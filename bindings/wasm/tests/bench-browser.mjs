// SPDX-License-Identifier: MIT
import assert from "node:assert/strict";
import {writeFileSync, readFileSync, existsSync, statSync, readdirSync} from "node:fs";
import {join,resolve,extname} from "node:path";
import {createServer} from "node:http";
import {spawnSync} from "node:child_process";
import {brotliCompressSync,constants} from "node:zlib";
import {createRequire} from "node:module";
const {chromium}=createRequire(import.meta.url)("playwright");
writeFileSync("index.html", '<!doctype html><meta charset="utf-8"><title>WASM paired browser benchmark</title><script type="module" src="/app.mjs"></script>');
writeFileSync("app.mjs", `
const name=new URL(location.href).searchParams.get("engine"),start=performance.now();
try {
 let board, first, ready, count, perft, cleanup=()=>{};
 if(name==="wasm"){
   const m=await import("gigachess-wasm"); await m.initialize();
   board=new m.Board(); first=board.countLegalMoves();ready=performance.now();board.zobristBigInt();
   count=()=>board.countLegalMoves();perft=()=>Number(board.perft(4));cleanup=()=>board.free();
 }else if(name==="js"){
   const m=await import("gigachess");board=m.Board.fromFen();first=board.countLegalMoves();ready=performance.now();
   await m.ensureMagicTablesLoaded();await m.ensureZobristLoaded();board.zobristBigInt();
   count=()=>board.countLegalMoves();perft=()=>board.perft(4);
 }else if(name==="ultra"){
   const m=await import("ultrachess");board=await m.Chess.create();first=board.moves({raw:true}).length;ready=performance.now();board.hash();
   count=()=>board.moves({raw:true}).length;perft=()=>Number(board.perft(4));cleanup=()=>board.dispose();
 }else throw Error("unknown engine");
 const warmed=performance.now();
 let n=0;const ct=performance.now();for(let i=0;i<100000;i++)n+=count();const countMs=performance.now()-ct;
 let perftResult;const samples=[];for(let i=0;i<7;i++){const t=performance.now();perftResult=perft();if(i>=2)samples.push(performance.now()-t);}
 cleanup();
 window.result={first,perftResult,countResult:n,firstMs:ready-start,readyMs:warmed-start,navigationFirstMs:ready,navigationReadyMs:warmed,countMs,perftMs:samples};
}catch(error){window.result={error:String(error)};}
`);
const build=spawnSync(process.execPath,[resolve("node_modules/vite/bin/vite.js"),"build"],{stdio:["ignore","pipe","pipe"],encoding:"utf8"});
process.stderr.write(build.stdout??"");process.stderr.write(build.stderr??"");
if(build.error)throw build.error;assert.equal(build.status,0);
const root=resolve("dist"),cache=new Map;let requests=0,bodyBytes=0;
function preload(dir){for(const item of readdirSync(dir,{withFileTypes:true})){const path=join(dir,item.name);if(item.isDirectory())preload(path);else cache.set(path,brotliCompressSync(readFileSync(path),{params:{[constants.BROTLI_PARAM_QUALITY]:5}}));}}
preload(root);
const server=createServer((req,res)=>{
 const path=resolve(root,"."+new URL(req.url,"http://x").pathname),actual=path===root?join(root,"index.html"):path;
 if(!actual.startsWith(root+"/")||!existsSync(actual)||!statSync(actual).isFile()){res.writeHead(404).end();return;}
 res.setHeader("Content-Type",extname(actual)===".wasm"?"application/wasm":extname(actual)===".js"?"text/javascript":"text/html");
 res.setHeader("Content-Encoding","br");res.setHeader("Cache-Control","public, max-age=600");
 const data=cache.get(actual); requests++;bodyBytes+=data.length;res.end(data);
});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const base="http://127.0.0.1:"+server.address().port;
const browserOptions=process.env.BROWSER_EXECUTABLE?{headless:true,executablePath:process.env.BROWSER_EXECUTABLE,args:["--no-sandbox","--disable-setuid-sandbox"]}:{headless:true};
const browser=await chromium.launch(browserOptions);
try {
 for(let trial=0;trial<3;trial++)for(const mobile of [false,true])for(const engine of (trial%2?["ultra","wasm","js"]:["js","wasm","ultra"])){
   const context=await browser.newContext(mobile?{viewport:{width:390,height:844},isMobile:true,hasTouch:true}:{});
   try {
    const page=await context.newPage(),cdp=await context.newCDPSession(page),urls=[];
    page.on("request",r=>urls.push(r.url()));
    if(mobile){
      await cdp.send("Emulation.setCPUThrottlingRate",{rate:4});
      await cdp.send("Network.emulateNetworkConditions",{offline:false,latency:50,downloadThroughput:500000,uploadThroughput:125000});
    }
    const url=base+"/index.html?engine="+engine;
    for(const cached of [false,true]){
      const priorRequests=requests,priorBytes=bodyBytes;
      await page.goto(url);await page.waitForFunction(()=>!!window.result,{},{timeout:90000});
      const result=await page.evaluate(()=>window.result);
      assert.ok(!result.error,JSON.stringify(result));assert.equal(result.first,20);assert.equal(result.perftResult,197281);assert.equal(result.countResult,2000000);
      assert.ok(urls.every(x=>x.startsWith(base+"/")));
      console.log(JSON.stringify({browser:browser.version(),trial,mobile,cached,engine,actualRequests:requests-priorRequests,bodyBytes:bodyBytes-priorBytes,...result}));
    }
   }finally{await context.close();}
 }
}finally{await browser.close();server.close();}

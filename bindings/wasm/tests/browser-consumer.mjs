// SPDX-License-Identifier: MIT
import assert from "node:assert/strict";
import {writeFileSync, readFileSync, existsSync, statSync, readdirSync} from "node:fs";
import {join, resolve, extname} from "node:path";
import {createServer} from "node:http";
import {spawnSync} from "node:child_process";
import {createRequire} from "node:module";
const require=createRequire(import.meta.url);
const pw=require("playwright");
writeFileSync("index.html", '<!doctype html><html><head><meta charset="utf-8"><title>WASM browser consumer</title></head><body><script type="module" src="/app.mjs"></script></body></html>');
writeFileSync("app.mjs", `
import {Board, initialize, initialized, replayBatch, nativeVersion} from "gigachess-wasm";
window.imported = !initialized();
window.rejectMismatchedCore = async (url) => {
  const bytes = new Uint8Array(await (await fetch(url)).arrayBuffer());
  const marker = new TextEncoder().encode("0.6.1");
  let found=0;
  for(let i=0;i<=bytes.length-marker.length;i++){
    if(marker.every((value,j)=>bytes[i+j]===value)){bytes[i+4]=0x32;found++;i+=4;}
  }
  if(!found || !WebAssembly.validate(bytes)) throw Error("invalid mismatch fixture");
  let rejected=false;
  try{await initialize(bytes);}catch(error){rejected=String(error).includes("Incompatible GigaChess WASM core: expected 0.6.1, got 0.6.2");}
  return rejected && !initialized();
};
window.run = async () => {
  try {
    if (initialized()) throw Error("implicit initialization");
    let rejected=false; try { new Board(); } catch { rejected=true; }
    if (!rejected) throw Error("missing init guard");
    await initialize();
    const b = new Board(), owned = new Uint16Array(256);
    if (b.countLegalMoves() !== 20 || b.legalMovesInto(owned) !== 20) throw Error("movegen parity");
    if (b.perft(4) !== 197281n) throw Error("perft parity");
    const original = owned.slice();
    b.playSan("e4");
    if (b.zobristBigInt() !== 0x823c9b50fd114196n) throw Error("hash parity");
    if (!owned.every((v,i)=>v===original[i])) throw Error("external buffer alias");
    if (replayBatch(new Uint16Array([1804,2356]),new Uint32Array([0,2])).length!==96) throw Error("batch parity");
    b.free(); window.result={passed:true, nativeVersion, moves:20, perft:197281};
  } catch (error) { window.result={passed:false,error:String(error)}; }
};
`);
const build=spawnSync(process.execPath,[resolve("node_modules/vite/bin/vite.js"),"build"],{stdio:["ignore","pipe","pipe"],encoding:"utf8"});
process.stderr.write(build.stdout??"");process.stderr.write(build.stderr??"");
if(build.error)throw build.error;
assert.equal(build.status,0);
const output=resolve("dist");
const assets=readdirSync(join(output,"assets"));
assert.equal(assets.filter(x=>x.endsWith(".wasm")).length,1,"bundle must retain colocated WASM exactly once");
const server=createServer((request,response)=>{
 const path=resolve(output,"."+new URL(request.url,"http://x").pathname);
 const actual=path===output?join(output,"index.html"):path;
 if(!actual.startsWith(output+"/")||!existsSync(actual)||!statSync(actual).isFile()){response.writeHead(404).end();return;}
 response.setHeader("Content-Type",extname(actual)===".wasm"?"application/wasm":extname(actual)===".js"?"text/javascript":"text/html");
 response.end(readFileSync(actual));
});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const url="http://127.0.0.1:"+server.address().port;
const names=process.env.BROWSER_ENGINES?.split(",")??["chromium","firefox","webkit"];
try {
 for(const name of names){
   let options={headless:true};
   if(process.env.BROWSER_EXECUTABLE && name==="chromium") options={...options,executablePath:process.env.BROWSER_EXECUTABLE,args:["--no-sandbox","--disable-setuid-sandbox"]};
   const browser=await pw[name].launch(options);
   try {
     const mismatch=await browser.newPage();
     await mismatch.goto(url);
     await mismatch.waitForFunction(()=>window.imported===true);
     const asset=url+"/assets/"+assets.find(x=>x.endsWith(".wasm"));
     assert.equal(await mismatch.evaluate(asset=>window.rejectMismatchedCore(asset),asset),true);
     await mismatch.close();
     const page=await browser.newPage();
     const requests=[];
     page.on("request",r=>requests.push(r.url()));
     await page.goto(url);
     await page.waitForFunction(()=>window.imported===true);
     assert.ok(!requests.some(x=>x.endsWith(".wasm")),"WASM loaded before initialize");
     await page.evaluate(()=>window.run());
     await page.waitForFunction(()=>window.result!==undefined);
     const status=await page.evaluate(()=>window.result);
     assert.equal(status.passed,true,JSON.stringify(status));
     assert.ok(requests.every(x=>x.startsWith(url+"/")));
     assert.equal(requests.filter(x=>x.endsWith(".wasm")).length,1);
     console.log(JSON.stringify({browser:name,version:browser.version(),...status,explicitLocalWasmRequests:1,mismatchedCoreRejected:true}));
   } finally { await browser.close(); }
 }
}finally{server.close();}

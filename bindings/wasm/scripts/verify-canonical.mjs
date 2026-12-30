// SPDX-License-Identifier: MIT
// Cross-platform installed-archive qualification. No build or publication.
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {cpSync,mkdirSync,readFileSync,readdirSync,writeFileSync} from "node:fs";
import {join,resolve} from "node:path";
import {spawnSync} from "node:child_process";
import {fileURLToPath} from "node:url";
const binding=resolve(fileURLToPath(new URL("..",import.meta.url)));
const repo=resolve(binding,"../..");
const temp=process.env.RUNNER_TEMP;
assert.ok(temp,"RUNNER_TEMP required for isolated qualification");
const source=join(temp,"canonical-x64");
const archive=join(source,"gigachess-wasm-0.1.0.tgz");
const expected=readFileSync(join(source,"SHA256SUMS"),"utf8").match(/^([0-9a-f]{64})\s+.*gigachess-wasm-0\.1\.0\.tgz$/m)?.[1];
assert.ok(expected);
assert.equal(createHash("sha256").update(readFileSync(archive)).digest("hex"),expected);
const out=join(temp,"canonical-receipts");mkdirSync(out);
writeFileSync(join(out,"archive.json"),JSON.stringify({archiveSHA256:expected,platform:process.platform,arch:process.arch,node:process.version})+"\n");
const consumer=join(temp,"canonical-consumer");mkdirSync(consumer);
const env={...process.env,GIGACHESS_FIXTURES:join(repo,"tests","data")};
function execute(command,args,{capture=false}={}){
 const result=spawnSync(command,args,{cwd:consumer,env,encoding:"utf8",shell:process.platform==="win32"&&command==="npm",stdio:capture?["ignore","pipe","inherit"]:"inherit",maxBuffer:10*1024*1024});
 if(result.error)throw result.error;
 if(result.status!==0)throw Error(command+" failed: "+result.status);
 return result.stdout??"";
}
execute("npm",["init","-y"]);
execute("npm",["install","--ignore-scripts","--no-audit","--no-fund",archive,"gigachess@0.10.1","ultrachess@1.4.0","typescript@5.9.3","@types/node@24.10.1"]);
const metadata=JSON.parse(readFileSync(join(consumer,"node_modules","gigachess-wasm","package.json"),"utf8"));
assert.equal(metadata.name,"gigachess-wasm");assert.equal(metadata.version,"0.1.0");
assert.notEqual(metadata.private,true,"canonical staged archive must be release-admissible without metadata rebuild");
assert.equal(metadata.publishConfig?.access,"public");
assert.equal(JSON.parse(readFileSync(join(binding,"package.json"),"utf8")).private,true);
for(const name of readdirSync(join(binding,"tests")))cpSync(join(binding,"tests",name),join(consumer,name));
function capture(name,args){
 const text=execute(process.execPath,args,{capture:true});
 process.stdout.write(text);writeFileSync(join(out,name),text);return text;
}
capture("version-guard.json",["version-guard.mjs"]);
capture("parity.json",["test-package.mjs"]);
const tsc=join(consumer,"node_modules","typescript","bin","tsc");
execute(process.execPath,[tsc,"--strict","--module","NodeNext","--target","ES2022","--lib","ES2022,ESNext.Disposable","--types","node","--noEmit","types-consumer.mts"]);
execute(process.execPath,[tsc,"--strict","--module","NodeNext","--target","ES2022","--lib","ES2022,DOM,ESNext.Disposable","--noEmit","types-node-dom.mts"]);
execute(process.execPath,[tsc,"--strict","--module","ESNext","--moduleResolution","Bundler","--customConditions","browser","--target","ES2022","--lib","ES2022,DOM,ESNext.Disposable","--noEmit","types-browser.mts"]);
capture("warm.jsonl",["bench-package.mjs"]);
let cold="";
for(let i=0;i<5;i++)for(const engine of ["wasm","js","ultra"])cold+=execute(process.execPath,["cold-package.mjs",engine],{capture:true});
process.stdout.write(cold);writeFileSync(join(out,"cold.jsonl"),cold);
if(process.env.CANONICAL_SCALE==="1"){
 capture("scale-reference.json",["prepare-scale.mjs"]);
 capture("scale.json",["--expose-gc","scale-package.mjs","wasm","2000"]);
}
cpSync(join(consumer,"package-lock.json"),join(out,"consumer-package-lock.json"));
console.log("EXACT_CANONICAL_ARCHIVE_QUALIFIED "+expected+" "+process.platform+"/"+process.arch);

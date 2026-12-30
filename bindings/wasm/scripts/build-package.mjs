// SPDX-License-Identifier: MIT
import {spawnSync} from "node:child_process";
import {cpSync, mkdirSync, readFileSync, rmSync, writeFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
import {join, resolve} from "node:path";
const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const repo = resolve(root, "../..");
const target = join(root, "target");
const pkg = join(root, "package");
const exec = (command, args, opts = {}) => {
  const result = spawnSync(command, args, {cwd: root, encoding: "utf8", stdio: "inherit", ...opts});
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(command + " failed: " + result.status);
  return result.stdout;
};
const cli = process.env.WASM_BINDGEN ?? "wasm-bindgen";
if (exec(cli, ["--version"], {stdio: ["ignore", "pipe", "inherit"]}).trim() !== "wasm-bindgen 0.2.131") {
  throw new Error("Require exact wasm-bindgen CLI 0.2.131");
}
const coreManifest = readFileSync(join(repo, "Cargo.toml"), "utf8");
if (!/^version\s*=\s*"0\.6\.1"/m.test(coreManifest)) throw new Error("Unqualified native core version");
exec("cargo", ["build", "--manifest-path", join(root,"Cargo.toml"), "--locked", "--release",
  "--lib", "--target", "wasm32-unknown-unknown"], {env: {...process.env, CARGO_TARGET_DIR: target}});
rmSync(pkg, {recursive: true, force: true});
mkdirSync(join(pkg,"dist"), {recursive: true});
exec(cli, ["--target", "web", "--out-dir", join(pkg,"dist"),
  join(target,"wasm32-unknown-unknown","release","gigachess_wasm_bindings.wasm")]);
for (const name of ["api.mjs","browser.mjs","node.mjs","index.d.ts","node.d.ts"]) cpSync(join(root,"js",name),join(pkg,name));
cpSync(join(repo,"LICENSE"), join(pkg,"LICENSE"));
cpSync(join(root,"licenses"),join(pkg,"licenses"),{recursive:true});
for (const name of ["README.md","THIRD_PARTY_NOTICES.md"]) cpSync(join(root,name),join(pkg,name));
const manifest = JSON.parse(readFileSync(join(root,"package.json"), "utf8"));
delete manifest.scripts; // packed package has no install/build script
writeFileSync(join(pkg,"package.json"),JSON.stringify(manifest,null,2)+"\n");
console.log("Built private qualified-candidate package directory; no publication: " + pkg);

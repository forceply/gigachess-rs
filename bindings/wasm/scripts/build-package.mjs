// SPDX-License-Identifier: MIT
import {spawnSync} from "node:child_process";
import {cpSync, mkdirSync, readFileSync, rmSync, writeFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
import {join, resolve} from "node:path";
import {homedir} from "node:os";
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
const encodedFlags = [
  "--remap-path-prefix=" + repo + "=/gigachess-source",
  "--remap-path-prefix=" + resolve(process.env.CARGO_HOME ?? join(homedir(), ".cargo")) + "=/cargo-registry"
].join("\u001f");
exec("cargo", ["build", "--manifest-path", join(root,"Cargo.toml"), "--locked", "--release",
  "--lib", "--target", "wasm32-unknown-unknown"], {env: {...process.env, CARGO_TARGET_DIR: target, CARGO_ENCODED_RUSTFLAGS: encodedFlags}});
rmSync(pkg, {recursive: true, force: true});
mkdirSync(join(pkg,"dist"), {recursive: true});
exec(cli, ["--target", "web", "--out-dir", join(pkg,"dist"),
  join(target,"wasm32-unknown-unknown","release","gigachess_wasm_bindings.wasm")]);
for (const name of ["api.mjs","browser.mjs","node.mjs","index.d.ts","node.d.ts","core.d.ts"]) cpSync(join(root,"js",name),join(pkg,name));
cpSync(join(repo,"LICENSE"), join(pkg,"LICENSE"));
cpSync(join(root,"licenses"),join(pkg,"licenses"),{recursive:true});
for (const name of ["README.md","THIRD_PARTY_NOTICES.md"]) cpSync(join(root,name),join(pkg,name));
const manifest = JSON.parse(readFileSync(join(root,"package.json"), "utf8"));
if (manifest.private !== true) throw new Error("Source manifest must remain non-publishable");
const mode = process.env.GIGACHESS_WASM_PACK_MODE ?? "private";
if (mode !== "private" && mode !== "release-candidate") throw new Error("Unrecognized pack mode");
if (mode === "release-candidate") {
  // Staging only: no registry operation, credentials, tag, or source mutation.
  // Owner-approved publishing can later use precisely the qualified archive.
  delete manifest.private;
  manifest.publishConfig = {access: "public"};
}
delete manifest.scripts; // packed package has no install/build script
writeFileSync(join(pkg,"package.json"),JSON.stringify(manifest,null,2)+"\n");
console.log("Built " + mode + " package staging directory; no publication: " + pkg);

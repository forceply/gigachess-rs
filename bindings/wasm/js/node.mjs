// SPDX-License-Identifier: MIT
import {readFileSync} from "node:fs";
import * as raw from "./dist/gigachess_wasm_bindings.js";
import {createApi, nativeVersion, validateNativeVersion} from "./api.mjs";
let exports;
export function initializeSync(input) {
  if (exports) return;
  const module = input ?? readFileSync(new URL("./dist/gigachess_wasm_bindings_bg.wasm", import.meta.url));
  const instance = raw.initSync({module});
  validateNativeVersion(raw);
  exports = instance;
}
export async function initialize(input) { initializeSync(input); }
export function initialized() { return exports !== undefined; }
export const {Board, replayBatch} = createApi(() => exports ? raw : undefined, () => exports.memory);
export {nativeVersion};

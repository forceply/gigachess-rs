// SPDX-License-Identifier: MIT
import {readFileSync} from "node:fs";
import * as raw from "./dist/gigachess_wasm_bindings.js";
import {createApi} from "./api.mjs";
let exports;
export function initializeSync(input) {
  if (exports) return;
  const module = input ?? readFileSync(new URL("./dist/gigachess_wasm_bindings_bg.wasm", import.meta.url));
  exports = raw.initSync({module});
}
export async function initialize(input) { initializeSync(input); }
export function initialized() { return exports !== undefined; }
export const {Board, replayBatch} = createApi(() => exports ? raw : undefined, () => exports.memory);
export const nativeVersion = "0.6.1";

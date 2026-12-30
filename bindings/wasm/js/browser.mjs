// SPDX-License-Identifier: MIT
import * as raw from "./dist/gigachess_wasm_bindings.js";
import {createApi, nativeVersion, validateNativeVersion} from "./api.mjs";
let exports, pending;
export function initialize(input) {
  if (exports) return Promise.resolve();
  if (!pending) {
    // wasm-bindgen accepts a verified caller-supplied Module/BufferSource, URL,
    // or uses the colocated asset. No implicit request at module import.
    pending = raw.default(input === undefined ? undefined : {module_or_path: input})
      .then(value => { validateNativeVersion(raw); exports = value; })
      .catch(error => { pending = undefined; throw error; });
  }
  return pending;
}
export function initialized() { return exports !== undefined; }
export const {Board, replayBatch} = createApi(() => exports ? raw : undefined, () => exports.memory);
export {nativeVersion};

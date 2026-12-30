export * from "./core.js";
export type WasmInput = BufferSource | WebAssembly.Module;
export function initialize(input?: WasmInput | URL | Request | Response): Promise<void>;

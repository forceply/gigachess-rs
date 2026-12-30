export * from "./core.js";
/** WebAssembly.Module is accepted when the consumer declares that global.
 * Node-only tsconfigs without DOM libs can pass bytes without adding DOM types. */
type AvailableWasmModule = typeof globalThis extends {
    WebAssembly: { Module: abstract new (...args: never[]) => infer M }
} ? M : never;
export type NodeWasmInput = ArrayBuffer | ArrayBufferView | AvailableWasmModule;
export function initialize(input?: NodeWasmInput): Promise<void>;
export function initializeSync(input?: NodeWasmInput): void;

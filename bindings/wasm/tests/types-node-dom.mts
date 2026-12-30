import {initializeSync, initialize, type NodeWasmInput} from "gigachess-wasm";
const module: NodeWasmInput = new WebAssembly.Module(new Uint8Array(0));
initializeSync(module);
await initialize(module);

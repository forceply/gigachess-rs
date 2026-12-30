export * from "./index.js";
export function initialize(input?: BufferSource | WebAssembly.Module): Promise<void>;
export function initializeSync(input?: BufferSource | WebAssembly.Module): void;

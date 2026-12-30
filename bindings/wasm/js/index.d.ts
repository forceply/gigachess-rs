export type Variant = "standard" | "chess960";
export type WasmInput = BufferSource | WebAssembly.Module;
export function initialize(input?: WasmInput | URL | Request | Response): Promise<void>;
export function initialized(): boolean;
export const nativeVersion: "0.6.1";
export class Board {
  constructor();
  static fromFen(fen?: string, variant?: Variant): Board;
  static fromBinary(bytes: Uint8Array): Board;
  free(): void;
  [Symbol.dispose](): void;
  clone(): Board;
  loadFen(fen: string, variant?: Variant): void;
  loadBinary(bytes: Uint8Array): void;
  toFen(): string;
  toBinary(): Uint8Array;
  get isChess960(): boolean;
  zobristBigInt(): bigint;
  repetitionKeyBigInt(): bigint;
  inCheck(): boolean;
  countLegalMoves(): number;
  legalMoves(): Uint16Array;
  legalMovesInto(out: Uint16Array): number;
  isLegal(word: number): boolean;
  play(word: number): boolean;
  parseSan(san: string): number | null;
  toSan(word: number): string | null;
  parseUci(uci: string): number | null;
  toUci(word: number): string | null;
  playSan(san: string): number;
  replay(words: Uint16Array): void;
  perft(depth: number): bigint;
}
/** All games share a standard starting position or supplied checked Board96.
 * Offsets include zero and words.length; adjacent equal offsets are empty games.
 * Returns concatenated 96-byte endpoints; throws without partial output. */
export function replayBatch(words: Uint16Array, offsets: Uint32Array, start?: Uint8Array): Uint8Array;

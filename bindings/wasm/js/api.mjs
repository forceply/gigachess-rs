// SPDX-License-Identifier: MIT
// Checked facade. Raw generated ABI and memory are not package exports.
export const nativeVersion = "0.6.1";
export function validateNativeVersion(raw) {
  const actual = raw.nativeVersion();
  if (actual !== nativeVersion) throw new Error("Incompatible GigaChess WASM core: expected " + nativeVersion + ", got " + actual);
}
const MAX_WORDS = 4 * 1024 * 1024;
const MAX_GAMES = 65536;
const MAX_GAME_PLIES = 65536;
const MAX_LIST = 256;
const MAX_FEN = 4096;
const MAX_SAN = 128;
const EMPTY_BOARD = new Uint8Array(0);
const INITIAL_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const copyWords = Function.call.bind(Uint16Array.prototype.set);
const shared = (value) => typeof SharedArrayBuffer !== "undefined" && value.buffer instanceof SharedArrayBuffer;
const needWord = (word) => {
  if (!Number.isInteger(word) || word < 0 || word > 0xffff) throw new TypeError("Move2 must be an unsigned 16-bit integer");
  return word;
};
const needFen = (fen) => {
  if (typeof fen !== "string" || fen.length > MAX_FEN) throw new TypeError("Expected bounded FEN string");
  return fen;
};
const needVariant = (variant) => {
  if (variant !== "standard" && variant !== "chess960") throw new TypeError("Expected standard or chess960 variant");
  return variant === "chess960";
};
const needBoard96 = (bytes) => {
  if (!(bytes instanceof Uint8Array) || bytes.byteLength !== 96) throw new TypeError("Expected a 96-byte Board96 Uint8Array");
  if (shared(bytes)) throw new TypeError("Shared mutable Board96 is not accepted");
  return bytes;
};
const needWords = (words, max) => {
  if (!(words instanceof Uint16Array) || words.length > max) throw new TypeError("Expected bounded Move2 Uint16Array");
  if (shared(words)) throw new TypeError("Shared mutable Move2 is not accepted");
  return words;
};
const needSan = (san) => {
  if (typeof san !== "string" || san.length > MAX_SAN) throw new TypeError("Expected bounded SAN string");
  return san;
};
const needUci = (uci) => {
  if (typeof uci !== "string" || uci.length > 5) throw new TypeError("Expected bounded UCI string");
  return uci;
};
const OWNED_NATIVE = Symbol("native board");
export function createApi(getNative, getMemory) {
  function ready() {
    const raw = getNative();
    if (!raw) throw new Error("GigaChess WASM is not initialized; await initialize() first");
    return raw;
  }
  class Board {
    #inner;
    constructor(token, inner) {
      if (token === OWNED_NATIVE) this.#inner = inner;
      else if (token === undefined) this.#inner = new (ready().NativeBoard)();
      else throw new TypeError("Use Board.fromFen or Board.fromBinary");
    }
    static fromFen(fen, variant = "standard") {
      const chess960 = needVariant(variant);
      if (fen === undefined && !chess960) return new Board();
      return new Board(OWNED_NATIVE, ready().NativeBoard.fromFen(needFen(fen === undefined ? INITIAL_FEN : fen), chess960));
    }
    static fromBinary(bytes) {
      return new Board(OWNED_NATIVE, ready().NativeBoard.fromBinary(needBoard96(bytes)));
    }
    #live() {
      if (!this.#inner) throw new Error("GigaChess Board is disposed");
      return this.#inner;
    }
    free() { this.#inner?.free(); this.#inner = undefined; }
    [Symbol.dispose]() { this.free(); }
    clone() { return new Board(OWNED_NATIVE, this.#live().cloneBoard()); }
    loadFen(fen, variant = "standard") { this.#live().loadFen(needFen(fen), needVariant(variant)); }
    loadBinary(bytes) { this.#live().loadBinary(needBoard96(bytes)); }
    toFen() { return this.#live().toFen(); }
    toBinary() { return this.#live().toBinary(); }
    get isChess960() { return this.#live().isChess960(); }
    zobristBigInt() { return this.#live().zobrist(); }
    repetitionKeyBigInt() { return this.#live().repetitionKey(); }
    inCheck() { return this.#live().inCheck(); }
    countLegalMoves() { return this.#live().countLegalMoves(); }
    legalMoves() { return this.#live().legalMoves(); }
    legalMovesInto(out) {
      if (!(out instanceof Uint16Array) || out.length < MAX_LIST || shared(out)) {
        throw new TypeError("Expected caller-owned Uint16Array of at least 256 words");
      }
      const native = this.#live();
      const n = native.fillScratch();
      const address = native.scratchAddress();
      // No callbacks or awaits between native scratch fill and copy. Use current
      // buffer (WebAssembly memory.grow can invalidate an earlier view).
      if (n > MAX_LIST || address % 2 !== 0) throw new Error("Invalid native scratch bounds");
      copyWords(out, new Uint16Array(getMemory().buffer, address, n));
      return n;
    }
    isLegal(word) { return this.#live().isLegal(needWord(word)); }
    play(word) { return this.#live().play(needWord(word)); }
    parseSan(san) { return this.#live().parseSan(needSan(san)) ?? null; }
    toSan(word) { return this.#live().toSan(needWord(word)) ?? null; }
    parseUci(uci) { return this.#live().parseUci(needUci(uci)) ?? null; }
    toUci(word) { return this.#live().toUci(needWord(word)) ?? null; }
    playSan(san) { return this.#live().playSan(needSan(san)); }
    replay(words) { this.#live().replay(needWords(words, MAX_GAME_PLIES)); }
    perft(depth) {
      if (!Number.isInteger(depth) || depth < 0 || depth > 6) throw new RangeError("Perft depth must be 0..6");
      return this.#live().perft(depth);
    }
  }
  const replayBatch = (words, offsets, start = EMPTY_BOARD) => {
    needWords(words, MAX_WORDS);
    if (!(offsets instanceof Uint32Array) || offsets.length < 1 || offsets.length > MAX_GAMES + 1 ||
        shared(offsets)) throw new TypeError("Expected bounded replay offsets");
    if (offsets[0] !== 0 || offsets[offsets.length - 1] !== words.length) throw new RangeError("Replay offsets must cover the complete stream");
    for (let i = 1; i < offsets.length; i++) {
      if (offsets[i] < offsets[i - 1] || offsets[i] - offsets[i - 1] > MAX_GAME_PLIES) throw new RangeError("Invalid replay offsets");
    }
    if (start !== EMPTY_BOARD) needBoard96(start);
    return ready().replayBatch(words, offsets, start);
  };
  return {Board, replayBatch};
}

// SPDX-License-Identifier: MIT
//! Thin, checked WebAssembly bindings to the native GigaChess engine.
use gigachess::{
    fen::parse_fen_with_variant,
    san::{move_to_san, san_to_move},
    Board, Move, Variant, BOARD96_SIZE,
};
use wasm_bindgen::prelude::*;

pub const MAX_WORDS: usize = 4 * 1024 * 1024;
pub const MAX_GAMES: usize = 65_536;
pub const MAX_GAME_PLIES: usize = 65_536;
const MAX_MOVE_COUNT: usize = gigachess::movegen::MAX_MOVES;

fn invalid(msg: &str) -> JsError {
    JsError::new(msg)
}

fn checked_word(raw: u16) -> Option<Move> {
    if raw != Move::NULL.word() && raw >> 12 > 4 {
        return None;
    }
    Some(Move::from_word(raw))
}

fn parse_board(fen: &str, chess960: bool) -> Result<Board, JsError> {
    if fen.len() > 4096 {
        return Err(invalid("FEN exceeds size limit"));
    }
    parse_fen_with_variant(
        fen,
        if chess960 {
            Variant::Chess960
        } else {
            Variant::Standard
        },
    )
    .map_err(|_| invalid("Invalid FEN for explicit variant"))
}

fn apply_words(board: &mut Board, words: &[u16]) -> Result<(), JsError> {
    for (index, &raw) in words.iter().enumerate() {
        board
            .play(checked_word(raw).ok_or_else(|| invalid("Invalid Move2 promotion field"))?)
            .map_err(|_| invalid(&format!("Illegal Move2 at ply {}", index + 1)))?;
    }
    Ok(())
}

#[wasm_bindgen]
pub struct NativeBoard {
    board: Board,
    // Dedicated output-only storage; stable address during this board's life.
    // The JS facade never exposes the raw module, memory, or this pointer.
    scratch: [u16; MAX_MOVE_COUNT],
}

impl NativeBoard {
    fn owned(board: Board) -> Self {
        Self {
            board,
            scratch: [0; MAX_MOVE_COUNT],
        }
    }
}

impl Default for NativeBoard {
    fn default() -> Self {
        Self::new()
    }
}

#[wasm_bindgen]
impl NativeBoard {
    #[wasm_bindgen(constructor)]
    pub fn new() -> Self {
        Self::owned(Board::startpos())
    }

    #[wasm_bindgen(js_name = fromFen)]
    pub fn from_fen(fen: &str, chess960: bool) -> Result<NativeBoard, JsError> {
        parse_board(fen, chess960).map(Self::owned)
    }

    #[wasm_bindgen(js_name = fromBinary)]
    pub fn from_binary(bytes: &[u8]) -> Result<NativeBoard, JsError> {
        Board::from_board96(bytes)
            .map(Self::owned)
            .map_err(|_| invalid("Invalid Board96"))
    }

    #[wasm_bindgen(js_name = cloneBoard)]
    pub fn clone_board(&self) -> NativeBoard {
        Self::owned(self.board)
    }

    #[wasm_bindgen(js_name = loadFen)]
    pub fn load_fen(&mut self, fen: &str, chess960: bool) -> Result<(), JsError> {
        self.board = parse_board(fen, chess960)?;
        Ok(())
    }

    #[wasm_bindgen(js_name = loadBinary)]
    pub fn load_binary(&mut self, bytes: &[u8]) -> Result<(), JsError> {
        self.board = Board::from_board96(bytes).map_err(|_| invalid("Invalid Board96"))?;
        Ok(())
    }

    #[wasm_bindgen(js_name = toFen)]
    pub fn to_fen(&self) -> String {
        self.board.to_fen()
    }

    #[wasm_bindgen(js_name = toBinary)]
    pub fn to_binary(&self) -> Result<Vec<u8>, JsError> {
        self.board
            .to_board96()
            .map(|b| b.to_vec())
            .map_err(|_| invalid("Invalid Board96 state"))
    }

    #[wasm_bindgen(js_name = isChess960)]
    pub fn is_chess960(&self) -> bool {
        self.board.is_chess960()
    }

    #[wasm_bindgen(js_name = zobrist)]
    pub fn zobrist(&self) -> u64 {
        self.board.zobrist()
    }

    #[wasm_bindgen(js_name = repetitionKey)]
    pub fn repetition_key(&self) -> u64 {
        self.board.repetition_key()
    }

    #[wasm_bindgen(js_name = inCheck)]
    pub fn in_check(&self) -> bool {
        self.board.in_check()
    }

    #[wasm_bindgen(js_name = countLegalMoves)]
    pub fn count_legal_moves(&self) -> u32 {
        self.board.count_legal_moves()
    }

    #[wasm_bindgen(js_name = legalMoves)]
    pub fn legal_moves(&self) -> Vec<u16> {
        self.board.legal_moves().iter().map(|m| m.word()).collect()
    }

    #[wasm_bindgen(js_name = fillScratch)]
    pub fn fill_scratch(&mut self) -> usize {
        let moves = self.board.legal_moves();
        for (i, m) in moves.iter().enumerate() {
            self.scratch[i] = m.word();
        }
        moves.len()
    }

    #[wasm_bindgen(js_name = scratchAddress)]
    pub fn scratch_address(&self) -> usize {
        self.scratch.as_ptr() as usize
    }

    #[wasm_bindgen(js_name = isLegal)]
    pub fn is_legal(&self, raw: u16) -> bool {
        checked_word(raw).is_some_and(|m| self.board.is_legal(m))
    }

    pub fn play(&mut self, raw: u16) -> bool {
        checked_word(raw).is_some_and(|m| self.board.play(m).is_ok())
    }

    #[wasm_bindgen(js_name = parseSan)]
    pub fn parse_san(&self, san: &str) -> Option<u16> {
        if san.len() > 128 {
            return None;
        }
        san_to_move(&self.board, san).map(Move::word)
    }

    #[wasm_bindgen(js_name = toSan)]
    pub fn to_san(&self, raw: u16) -> Option<String> {
        let m = checked_word(raw)?;
        if !self.board.is_legal(m) {
            return None;
        }
        move_to_san(&self.board, m).map(|san| san.to_string())
    }

    #[wasm_bindgen(js_name = parseUci)]
    pub fn parse_uci(&self, uci: &str) -> Option<u16> {
        if uci == "0000" {
            return self.board.is_legal(Move::NULL).then_some(Move::NULL.word());
        }
        let b = uci.as_bytes();
        if !(4..=5).contains(&b.len()) {
            return None;
        }
        let square = |file: u8, rank: u8| {
            if !(b'a'..=b'h').contains(&file) || !(b'1'..=b'8').contains(&rank) {
                return None;
            }
            Some(u16::from(file - b'a') + 8 * u16::from(rank - b'1'))
        };
        let promo = match b.get(4) {
            None => 0,
            Some(b'n') => 1,
            Some(b'b') => 2,
            Some(b'r') => 3,
            Some(b'q') => 4,
            _ => return None,
        };
        let raw = square(b[0], b[1])? | (square(b[2], b[3])? << 6) | (promo << 12);
        self.board.is_legal(Move::from_word(raw)).then_some(raw)
    }

    #[wasm_bindgen(js_name = toUci)]
    pub fn to_uci(&self, raw: u16) -> Option<String> {
        let m = checked_word(raw)?;
        self.board.is_legal(m).then(|| m.to_uci_string())
    }

    #[wasm_bindgen(js_name = playSan)]
    pub fn play_san(&mut self, san: &str) -> Result<u16, JsError> {
        let raw = self.parse_san(san).ok_or_else(|| invalid("Illegal SAN"))?;
        if !self.play(raw) {
            return Err(invalid("Illegal SAN"));
        }
        Ok(raw)
    }

    pub fn replay(&mut self, words: &[u16]) -> Result<(), JsError> {
        if words.len() > MAX_GAME_PLIES {
            return Err(invalid("Replay exceeds ply limit"));
        }
        let mut next = self.board;
        apply_words(&mut next, words)?;
        self.board = next;
        Ok(())
    }

    pub fn perft(&self, depth: u32) -> Result<u64, JsError> {
        if depth > 6 {
            return Err(invalid(
                "Perft depth exceeds public limit 6; use native engine for deeper traversal",
            ));
        }
        Ok(self.board.perft(depth))
    }
}

/// Shared start: empty bytes mean normal startpos; otherwise exact Board96.
/// Offsets include zero and final word count. Equal adjacent offsets represent
/// empty games. Validate the full bounded directory before producing output.
#[wasm_bindgen(js_name = replayBatch)]
pub fn replay_batch(words: &[u16], offsets: &[u32], start: &[u8]) -> Result<Vec<u8>, JsError> {
    if words.len() > MAX_WORDS
        || offsets.is_empty()
        || offsets.len() > MAX_GAMES + 1
        || offsets[0] != 0
        || offsets.last().copied() != Some(words.len() as u32)
        || offsets
            .windows(2)
            .any(|w| w[1] < w[0] || w[1] - w[0] > MAX_GAME_PLIES as u32)
    {
        return Err(invalid("Invalid or oversized replay directory"));
    }
    let base = if start.is_empty() {
        Board::startpos()
    } else {
        Board::from_board96(start).map_err(|_| invalid("Invalid starting Board96"))?
    };
    let mut out = Vec::with_capacity((offsets.len() - 1) * BOARD96_SIZE);
    for (game, range) in offsets.windows(2).enumerate() {
        let mut board = base;
        apply_words(&mut board, &words[range[0] as usize..range[1] as usize])
            .map_err(|_| invalid(&format!("Invalid game at index {game}")))?;
        out.extend_from_slice(
            &board
                .to_board96()
                .map_err(|_| invalid("Invalid endpoint Board96"))?,
        );
    }
    Ok(out)
}

#[wasm_bindgen(js_name = nativeVersion)]
pub fn native_version() -> String {
    "0.6.1".into()
}

// SPDX-License-Identifier: MIT
// Appended only to a disposable pinned ScidVault consumer test file, reusing
// the public exporter fixture generator. Not installed in ScidVault repository.
#[test]
fn upstream_active_variant_same_si4_fixture() {
    const FEN: &str = "rnbqkb1r/ppppp1pp/3n1p2/8/1QP5/5P2/PP1PP1PP/RNBK1BNR b kq - 6 5";
    let cancel = Cancel::default();
    let dir = PathBuf::from(std::env::var_os("GIGA_VARIANT_FIXTURE").unwrap());
    let mv = GigaMove::quiet(Square::from_coords(4,6), Square::from_coords(4,4));
    let expected = gigachess::fen::parse_fen_with_variant(FEN, gigachess::Variant::Standard).unwrap();
    assert!(expected.is_legal(mv));
    if std::env::var("GIGA_VARIANT_MODE").unwrap() == "write" {
        let mut r = make_record(0, PartialDate{year:2026,month:Some(12),day:Some(28)}, Score::Draw, &[mv]);
        r.game.start = Start::Fen { fen: FEN.into(), chess960:false };
        r.attributes = RecordAttributes::authored(&r.game).unwrap();
        assert_eq!(si4_export::create(&dir, [Ok(r)], &cancel).unwrap(),1);
    }
    let db = Database::open(&dir.join("database.si4"), Options::default(), &cancel).unwrap();
    let r = db.read(&cancel, |s| {
        let q=Query::new(Expr::True);
        let page=s.page(&q,&PageRequest::new(1)?,Cancellation::default())?;
        assert_eq!(page.ids.len(),1);
        let mut scratch=Default::default();
        let record=s.read_record(page.ids[0],&mut scratch)?.record;
        assert_eq!(record.game.start.board()?.to_board96().unwrap(),expected.to_board96().unwrap());
        assert_eq!(record.game.line.moves.len(),1);
        assert_eq!(record.game.line.moves[0].word,mv.word());
        Ok(())
    });
    if std::env::var("GIGA_VARIANT_MODE").unwrap() == "baseline-rejection" {
        assert_eq!(gigachess::fen::parse_fen(FEN).unwrap().variant(),gigachess::Variant::Chess960);
        let err=r.expect_err("published implicit variant incorrectly rejects this valid SI4 fixture");
        eprintln!("Verified exact baseline SI4 rejection: {err:?}");
        assert!(format!("{err:?}").to_ascii_lowercase().contains("unsupported"),"{err:?}");
    } else {
        r.expect("fixed upstream reads exact valid Standard setup record");
        assert_eq!(gigachess::fen::parse_fen(FEN).unwrap().variant(),gigachess::Variant::Standard);
    }
}

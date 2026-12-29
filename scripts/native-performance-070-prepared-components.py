from pathlib import Path
p=Path('consumers/research/current-driver-bench/src/bin/real_driver_compare.rs'); s=p.read_text(); old='''        query_results.insert(format!("{label}_prepared"),json!({
            "output":prepared_output,"first_after_preparation_ns":first,
            "preparation_ns":prep_ns,"retained_bytes":prepared.retained_bytes(),"samples_ns":samples
        }));'''
new='''        // Supplemental component timings, after the unchanged combined original.
        let (count_only, count_samples, count_first) = sample(repeats, || {
            db.read(&c, |s| s.prepared_opening_count(&prepared)).unwrap()
        });
        let (stat_only, stat_samples, stat_first) = sample(repeats, || {
            db.read(&c, |s| s.prepared_opening_statistics(&prepared)).unwrap()
        });
        let (row_only, row_samples, row_first) = sample(repeats, || {
            db.read(&c, |s| s.prepared_opening_rows(&prepared, &all, &target, &req)).unwrap()
        });
        assert_eq!(count_only, ordinary_count);
        assert_eq!(stat_only.continuations, ordinary_stats);
        let component_ids:Vec<_> = row_only.page.ids.into_iter().map(ordinal).collect();
        assert_eq!(serde_json::to_value(component_ids).unwrap(), prepared_output[2]);
        query_results.insert(format!("{label}_prepared"),json!({
            "output":prepared_output,"first_after_preparation_ns":first,
            "preparation_ns":prep_ns,"retained_bytes":prepared.retained_bytes(),"samples_ns":samples,
            "count_first_ns":count_first,"count_samples_ns":count_samples,
            "statistics_first_ns":stat_first,"statistics_samples_ns":stat_samples,
            "page_first_ns":row_first,"page_samples_ns":row_samples
        }));'''
assert s.count(old)==1; p.write_text(s.replace(old,new))

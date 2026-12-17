# Results provenance and verification

- `cancellation_summary.json` and `revenue_summary.json`: byte-for-byte original JSON exported from the user's actual MongoDB collections.
- The student-supplied original CSV (`data/raw/hotel_bookings.csv.gz`) was compared row by row to the raw JSON export: all 119,390 rows and 32 source fields matched after normalising null/date and numeric representations. Its uncompressed SHA-256 is recorded in the manifest.
- The original raw and cleaned arrays are preserved in gzip files under data/. Full SHA-256 checksums are in data/export_manifest.json. The samples contain actual records, including the identified anomalies.
- `quality_checks_from_exports.json`: independent comprehensive checks on the two full JSON exports, including exact ID correspondence, source changes, all derived fields, types, date range, missing values and reconciliation.
- `analysis_results_from_exports.json`: independently computed results for each business problem and sensitivity check using all 119,390 exported documents. All 14 cancellation summary group counts and rates and all 52 revenue summary group metrics agree with the original exports (monetary/ADR values to two decimals). Group totals agree: 44,224 cancellations, 74,388 eligible completed bookings and 25,986,976.03 estimated revenue.
- All scripts were JavaScript syntax-checked using Node. The preparation and query logic was aligned with the actual exports and the previously saved MongoDB workflow; the revised scripts have not been re-executed in Atlas from this environment. The evidence screenshots are actual past executions, not generated screenshots.
- No claim of live benchmark or index improvement: run optional index script in reproduction database and record returned, keys examined, documents examined and execution statistics if needed. 
- The two CSV files are readable flat conversions of the original JSON summary exports, not separate live CSV exports.

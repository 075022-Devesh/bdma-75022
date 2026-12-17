# Assignment 2 — Hotel Booking Demand Analysis

**BDMA individual assignment | NoSQL / MongoDB Atlas and Compass**  
**Author: Devesh Kanyal | Roll No. 075022**

## Submission report
- [One-page report (PDF)](075022_DeveshKanyal_Assignment2_Report.pdf)
- [Editable report (Word)](075022_DeveshKanyal_Assignment2_Report.docx)


This analysis uses 119,390 de-identified historic booking records across two hotels (July 2015–August 2017). The two business problems are cancellation-risk management and estimated accommodation-revenue planning.

## Main results

| Metric | Verified result |
|---|---:|
| Raw booking records | 119,390 |
| Prepared booking records | 119,390 |
| Cancelled bookings | 44,224 |
| Cancellation rate | 37.04% |
| Revenue-eligible completed bookings | 74,388 |
| Eligible stay nights | 254,282 |
| Estimated accommodation revenue (source currency units) | 25,986,976.03 |

The two actual MongoDB summary exports contain 14 hotel/segment cancellation groups and 52 hotel/month revenue groups. Every group was independently reconciled to the supplied full clean export. See [analysis](docs/analysis.md), [quality checks](results/quality_checks_from_exports.json), and [full analysis outputs](results/analysis_results_from_exports.json).

## Repository contents

- [Checklist](CHECKLIST.md): evidence, completion status, and remaining verification.
- [Dataset source and instructions](data/README.md): Kaggle source, attribution, full compressed raw and clean JSON, sample documents and checksums.
- [Data dictionary](docs/data_model.md) and [cleaning log](docs/cleaning_log.md).
- [MongoDB scripts](queries/): quality checks, preparation, analysis, summary generation, final checks and optional indexes.
- [Original cancellation export](results/cancellation_summary.json) and [original revenue export](results/revenue_summary.json).
- [Actual execution screenshots](screenshots/), with [evidence guide](docs/evidence.md).

## Run the code in MongoDB Compass (beginner-friendly)

### On the existing completed database — safe read-only steps

1. Open Compass and connect to your existing Atlas cluster. Select the database `Assignment_2`.
2. Open its MongoDB shell; type `use Assignment_2` and press Enter.
3. Open the relevant `.js` file in a text editor, copy its entire contents, then paste in the shell and press Enter. Scripts 01, 03 and 05 are read-only. Start with 05 for a quick verification, then 03 for the two problems, and 01 for raw quality.
4. Compare displayed results to the JSON results and original screenshots. The grouped outcomes are identical; row order and BSON numeric wrappers may differ.

### To reproduce from scratch — do not modify the original

1. Download and unzip the complete `data/raw/bookings_raw.json.gz` to a regular `.json` file (7-Zip on Windows works). See [data/README.md](data/README.md).
2. In Compass, create a new database `Assignment_2_repro` with collection `bookings_raw`. Open the collection and choose Add Data → Import JSON or CSV file. Select the extracted raw JSON (Extended JSON), not the small sample. Verify 119,390 documents and a BSON date for `reservation_status_date`. If you have limited Atlas space, use a separate project/cluster or local MongoDB rather than deleting existing work.
3. Open the shell, type `use Assignment_2_repro`, then run `01_quality_checks.js`, `02_prepare_clean.js`, `03_analysis.js`, `04_build_summaries.js`, and `05_final_checks.js` in order. Optional `06_optional_indexes.js` can demonstrate the effect of indexes. The preparation and summary scripts replace only their target collections in the reproduction database.
4. For verification only, the complete original clean export is also available. Do not import it over the prepared collection. To compare document-by-document, import it with a different collection name.
5. Capture output screenshots if fresh live execution or index explain evidence is required. No MongoDB credentials are stored here.

## Evidence and scope

The existing MongoDB screenshots and the two original JSON summary exports are authentic. The remaining results were independently calculated from all exported documents, not fabricated shell logs. The updated mongosh scripts have JavaScript syntax checks and their intended result logic was validated against the full exports; a fresh live Atlas execution of the reconstructed scripts and optional index benchmark has not been performed here. See [verification notes](results/verification_notes.md).

The one-page report is included above. The project dashboard is separate; this assignment contains the code, data, analysis and documented evidence. The course guide is at https://adityadua.com/BDMA/assignments.html. This checklist follows the previously captured Assignment 2 rubric; the live guide could not be retrieved during this packaging pass.

AI disclosure: ChatGPT helped organize files, develop and review MongoDB queries, independently reconcile exports and write documentation. I will review and be able to explain the queries in my own words.

# Assignment 1 — MongoDB Basics & Data Preparation

**E-Commerce Order and Inventory Management System**  
BDMA | Individual assignment | 15 marks  
**Author: Devesh Kanyal | Roll No. 075022**

## Submission report
- [One-page report (PDF)](075022_DeveshKanyal_Assignment1_Report.pdf)
- [Editable report (Word)](075022_DeveshKanyal_Assignment1_Report.docx)


## Goal
Create a comprehensible synthetic retail dataset, explain the document model, detect and repair quality problems, and demonstrate native MongoDB queries using actual exported data.

## Dataset
The source is the original, deterministic synthetic generation script in [queries/01_generate_raw.js](queries/01_generate_raw.js), reconstructed from our work. No actual customer or workplace records are included. Period: January 1–April 10, 2026 (UTC). Prices are in INR. The six original Compass exports are preserved byte-for-byte in [data/raw](data/raw) and [data/clean](data/clean).

| Collection | Raw | Clean |
|---|---:|---:|
| Customers | 31 | 30 |
| Products | 20 | 20 |
| Orders | 100 | 100 |
| Total | 151 | 150 |

See [data model and generation rules](docs/data_model.md), [sample documents](docs/sample_documents.json), [data dictionary](docs/data_dictionary.md), and [cleaning log](docs/cleaning_log.md).

## How to run

### Option A: verify the existing database (recommended for the student)
1. Open Compass and connect to your Atlas cluster. Never share your credentials.
2. Open the MongoDB shell and type `use Assignment_1`.
3. Open `queries/02_quality_checks.js` in Notepad or VS Code. Copy its contents, paste into mongosh, and execute. Save the console output as `results/live_quality_checks.txt`.
4. Repeat for `queries/04_queries.js`. Save the console output as `results/live_query_results.txt`.
5. Verify the numbers against the included JSON results and check the three clean business-ID unique indexes in the quality output.
6. No data is changed by these two scripts. Do not rerun the generation or cleaning scripts on the original database.

### Option B: reproduce from scratch
1. Connect to a MongoDB deployment with permission to create databases and indexes. The scripts are native mongosh JavaScript; no SQL/Python or external data download is needed.
2. In mongosh paste and execute the contents of `queries/01_generate_raw.js`. It targets **Assignment_1_repro**, refuses an existing nonempty database, and generates 151 raw documents.
3. Enter `use Assignment_1_repro` then paste `queries/02_quality_checks.js` to obtain before-cleaning results.
4. Paste `queries/03_clean.js` to copy raw data, apply the known synthetic fixes, and create unique indexes. It refuses to replace existing clean collections.
5. Run `queries/02_quality_checks.js` again, then `queries/04_queries.js` to produce the outputs. Wait for each block to finish.
6. Alternatively, with a fresh database, import the six supplied Extended JSON documents through Compass (Add Data → Import JSON/CSV → JSON; one collection per file). Use the scripts for verification and use the index commands from 03_clean.js separately if importing already-clean data. Do not import twice. To use the script checks, choose database name Assignment_1 or Assignment_1_repro.

## Expected and independently verified results
- Assignment 1 contains 150 cleaned documents in three entities and 151 original raw documents. 
- The cleaned dataset has no violations in the documented quality checks.
- 5 Delhi customers, 40 delivered orders, 31 January orders, 10 orders containing P001, and 3 with P001 quantity ≥2.
- Status counts reconcile to 100. Item values and stored order totals both reconcile to INR 321,200.
- The provided result files are independently computed from uploaded exports, not fabricated live console output. Scripts have been syntax-checked; the student executed both read-only scripts in Atlas through Compass (17 December 2026). Visible live results match independent checks. See [live evidence](screenshots/) and [verification notes](results/verification_notes.md). Full textual live logs were not supplied; the complete independently calculated outputs remain in results/.

See [query explanations](docs/query_explanations.md) and [submission checklist](CHECKLIST.md).

## Limitations
No real-world inference is warranted because the data is deliberately synthetic and cyclic. The catalogue stock field is not inventory movement history; order totals across all statuses are not realized revenue. No actual payment, shipping or cost records are present. Dates are stored in UTC. Reference existence is checked explicitly; MongoDB does not enforce foreign keys.

## Submission and disclosure
Course instructions: https://adityadua.com/BDMA/assignments.html (Assignment 1, Dataset Quality Checklist, How to Submit, AI policy; checked on 17 December 2026).

AI assistance: ChatGPT assisted with dataset generation, MongoDB query writing, validation of exports and documentation; I remain responsible for verifying and explaining every output.

Do not commit credentials, connection exports, or `.env`. Place this folder at `assignment1/` in the individual BDMA GitHub repository (e.g. `bdma-75022`). Submit the assignment-folder link in the class submission Google Sheet.

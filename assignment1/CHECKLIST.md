# Assignment 1 submission checklist

Based on the professor's [assignment guide](https://adityadua.com/BDMA/assignments.html#assignment1), dataset-quality requirements and submission policy. Individual, 15 marks. No individual criterion marks allocation is published; the 100-point rubric applies to the team project.

## Assignment requirements

| Requirement | Evidence in this folder | Status |
|---|---|---|
| Original data in real business domain; declare synthetic source, generation, coverage and grain | README, docs/data_model.md, data/raw and queries/01_generate_raw.js | Included; raw exports inspected |
| Entities, IDs, references and embedding with justification | docs/data_model.md | Included |
| Sample documents | docs/sample_documents.json | Included from exports |
| Field meaning, types, units, valid values and missing-value policy | docs/data_dictionary.md | Included |
| Check duplicates, missing values, types, dates, categories, ranges, relationships and totals | queries/02_quality_checks.js and results/quality_checks_from_exports.json | Verified independently on exports and visible live results |
| Before/after counts and reason for each fix; retain raw source | docs/cleaning_log.md, data/raw and data/clean, queries/03_clean.js | Included and verified on exports |
| Runnable insertion/creation and filter, projection, sort, count commands | queries/01_generate_raw.js, 04_queries.js | Syntax checked; read-only queries executed live; reproduction script not rerun |
| Relationship-aware MongoDB queries | queries/04_queries.js | Included; results independently verified |
| Outputs and explanations | results/query_results_from_exports.json, docs/query_explanations.md | Included; visible results verified live; full textual transcript not supplied |
| Reconciled source counts and compatible totals | results/quality_checks_from_exports.json, query_results_from_exports.json | Verified on exports |
| Reproduction instructions, expected results, limitations and AI disclosure | README.md | Included |
| Credentials excluded, repository accessible | .gitignore and review | No credentials found in packaged data/code; user must verify access |

## Final student actions before upload
- [x] Six supplied JSON files preserved in raw/clean folders.
- [x] Data dictionary, model, sample documents and cleaning trail included.
- [x] Query files and independently calculated outputs included.
- [x] README, AI disclosure and .gitignore included.
- [x] Run 02_quality_checks.js against Assignment_1 and verify visible counts and unique indexes (screenshots included).
- [x] Run 04_queries.js against Assignment_1 and verify visible results (screenshots included). Reproduction from scratch remains optional.
- [ ] Add complete text logs if available; screenshots and independent full output files already included.
- [ ] Review all documents and explain generation rules, joins and results in your own words.
- [ ] Upload the extracted assignment1/ folder (not only a ZIP) in the individual GitHub repository; also put .gitignore at repository root if one does not already exist.
- [ ] Ensure lecturer access (public repo or lecturer invited), submit repository link through LMS by announced deadline.

No dashboard or slide deck is required by the Assignment 1 instructions on the course page. Do not apply the separate team-project marking rubric to this assignment.

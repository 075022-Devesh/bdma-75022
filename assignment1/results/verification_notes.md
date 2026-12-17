# Offline verification of the supplied files

- All six original JSON exports were preserved byte-for-byte in this submission.
- The generation script was checked in a local JavaScript test harness that captures insertions and deliberate raw changes. Its 31 customer, 20 product and 100 order business-field values exactly matched the supplied raw exports, excluding MongoDB-generated _ids.
- Independently applying the documented cleaning actions to the raw exports reproduced all 150 cleaned documents, including the retained ObjectIds.
- All 4 MongoDB JavaScript files passed JavaScript syntax checking.
- The uploaded clean data was independently checked against the documented quality rules. Query outputs were independently recomputed and totals reconciled (see the two JSON result files).

These are offline tests, not proof that mongosh/Atlas ran every command. The uploaded exports do not contain index definitions or command history. Use the read-only scripts in the existing Assignment_1 database to capture live results and verify indexes before submission.

## Live verification evidence — 17 December 2026

The student's ten MongoDB Compass screenshots, in [screenshots](../screenshots), show execution of the two read-only scripts. The visible results match the independently checked quality outputs, including 151 raw and 150 clean records, all tested clean violation counts at zero, unique indexes on all three business IDs, 40 delivered orders, 10 orders containing P001, three orders where P001 quantity is at least two, relationship query outputs and INR 321,200 reconciled against item totals across all 100 orders. The final query completed and returned to the shell prompt. The screenshots do not constitute a complete textual transcript of every intermediate result. The full expected outputs independently computed from exports are provided separately.

# Cleaning and validation log

Evidence: direct comparison of the six user-exported files. The raw collections have 151 documents; the cleaned collections have 150. All ten deliberate errors were identified and the expected business values restored.

| Issue | Record | Before | Action / rationale | After | Affected check count |
|---|---|---|---|---|---|
| Duplicate business ID | C001 | Two identical customer records, different _ids | Remove one identical duplicate, keep one | One record | 1 extra → 0 |
| Missing email | C005 | Absent email | Restore known synthetic generation rule | customer5@example.com | 1 → 0 |
| City case | C008 | mumbai | Standardise to allowed spelling | Mumbai | 1 → 0 |
| Category case | P002 | electronics | Standardise to allowed category | Electronics | 1 → 0 |
| Price wrong type | P003 | String "599" | Convert numeric text to number | 599 | 1 → 0 |
| Stock below zero | P006 | -10 | Restore 10 + (6 × 7 mod 90) | 52 units | 1 → 0 |
| Date wrong type | O004 | String 2026-01-04 | Convert to BSON Date | 2026-01-04 UTC | 1 → 0 |
| Broken customer link | O010 | C999 | Restore generated customer ID | C010 | 1 → 0 |
| Negative item quantity | O015 | -2 | Restore 1 + (15 mod 3) | 1 unit | 1 → 0 |
| Incorrect order amount | O020 | 100 | Recompute prices × quantities | 2246 INR | 1 → 0 |
| Secondary total mismatch | O015 and O020 | 2 orders did not reconcile | Recalculate totals after quantity repair | Both reconcile | 2 → 0 |

The last row is a verification of the consequences of two introduced issues, not an eleventh deliberate issue; checks overlap and must not be added to count unique problems. No original raw records are modified during cleaning. Only the duplicate is removed from the working copy.

## Additional checks
The read-only quality script checks key patterns, duplicates by business ID, required fields, allowed city/category/status/payment, wrong numeric/date types, date bounds, stock and price ranges, missing links, embedded quantity/price validity, nonempty item arrays, and inconsistent order totals. All additional checks listed in the verified output have zero clean violations. No intentional error was invented for checks that returned zero.

| Range on clean exports | Observed min | Observed max |
|---|---:|---:|
| Catalogue price (INR) | 149 | 2499 |
| Stock (units) | 11 | 94 |
| Total order amount (INR) | 498 | 9495 |

The ranges are compatible with the known synthetic construction; no records were deleted for being large. Exact counts for all checks are in [quality results](../results/quality_checks_from_exports.json). These results were independently computed from the supplied JSON files, not presented as a captured shell session. To confirm indexes and capture live outputs, run the two read-only scripts against the existing database.

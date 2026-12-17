# Data preparation and quality verification

## Raw checks: 119,390 records

| Check | Observed count | Treatment |
|---|---:|---|
| Missing children | 4 | Convert NA to null; unknown is not zero |
| Missing country | 488 | Label Unknown |
| Missing agent | 16,340 | Retain null (optional source identifier) |
| Missing company | 112,593 | Retain null |
| Identical-pattern groups | 8,171 | Keep records; no original booking identifier |
| Extra identical-pattern records | 31,994 | Keep; test sensitivity separately |
| Negative lead time / nights | 0 | No change |
| Invalid cancellation flags | 0 | All flags 0 or 1 |
| Negative ADR | 1 | Flag and exclude from revenue |
| Zero nights | 715 | Retain; exclude from eligible revenue |
| Zero guests | 180 | Flag; exclude from eligible revenue |
| Zero ADR | 1,959 | Retain; eligible zero-rate bookings can be complimentary |
| Maximum ADR | 5,400 | Cancelled record; not revenue eligible |

Counts can overlap. Original MongoDB evidence is in screenshots 01–08. Full exports independently confirm these numbers.

## Actual preparation, not an imputed draft

1. Raw source remains unchanged; copy / transform into `bookings_clean`.
2. Change four raw NA children values to null and 488 missing countries to Unknown. Preserve existing numeric values; optional agent and company retain nulls.
3. Construct UTC arrival date from year/month/day. Add total nights, total guests (null if unknown children), four lead-time groups and meteorological calendar season.
4. Mark cancellation-eligible records with a valid 0/1 flag. All 119,390 qualify.
5. Mark eligible revenue only for noncancelled Check-Out records, positive stay nights/guests and nonnegative ADR. Records with null total guests are ineligible (all four are already cancelled).
6. Flag zero guests and negative ADR; set estimated revenue to ADR × total nights for eligible records and null otherwise.

The raw and clean exports have 119,390 distinct, identical MongoDB IDs in the same record order. No records were deleted; the only altered source-field values were 4 children and 488 country values. All 10 derived field definitions matched every exported clean document (numeric tolerance 1e-8 for floating-point amounts). All arrival dates matched component fields.

Post-cleaning 4 children and 4 total_guests remain intentionally null, not undiscovered errors; negative ADR and zero-night/guest records remain traceable but are excluded where applicable. There are 44,224 cancelled and 75,166 noncancelled records. Of the latter, 74,388 meet revenue eligibility; 778 are excluded.

See [quality checks](../results/quality_checks_from_exports.json) and the guarded [preparation script](../queries/02_prepare_clean.js). The final checks script prints the intended null counts instead of claiming every field is non-null.

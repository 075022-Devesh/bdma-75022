# Assignment 2 submission checklist

Based on the Assignment 2 requirements previously captured from https://adityadua.com/BDMA/assignments.html: source and preparation, two problem statements, runnable NoSQL queries, results, inferences and limitations. The earlier rubric package identifies Assignment 2 as 15 marks; no separate sub-mark weights recorded. Live guide not reachable during final packaging.

| Requirement | Status / evidence |
|---|---|
| Real, quality dataset distinct from Assignment 1 | Complete — 119,390 de-identified bookings, two hotels |
| Dataset source, attribution and download instructions | Complete — data/README.md; original CSV supplied and matched to raw export; exact download date unverified |
| Raw and clean dataset files | Complete — original CSV and full MongoDB JSON exports in lossless gzip; manifest and sample documents |
| Model and field dictionary | Complete — docs/data_model.md |
| Missing values, duplicate detection, invalid values and outliers | Complete — docs/cleaning_log.md; screenshots 01–08; full export checks |
| Documented cleaning, exclusions, date and type checks | Complete — query scripts and independent complete export verification |
| Problem 1: cancellation risk | Complete — business definition, MongoDB aggregations, live summary export, rates, inference and recommendations |
| Problem 2: estimated revenue / season | Complete — business definition, MongoDB aggregations, live summary export, revenue, inference and recommendations |
| Runnable MongoDB NoSQL scripts | Included — syntax checked, full-export logic verified; fresh live run not observed |
| Results from analyses, two actual summary collections | Complete — results/; 14 and 52 groups reconciled exactly |
| Limitations and sensitivity | Complete — duplicate-pattern and high-ADR comparisons, scope and revenue caveats |
| Actual execution screenshots | Complete — ten relevant screenshots, no credentials |
| Index performance evidence | Optional script included; fresh live explain output pending, no improvement claim |
| README / AI disclosure / credential exclusions | Included |
| Report | Complete — one-page PDF and Word report included |
| Project dashboard | Not a separate assignment; deferred to project |

## Before formal submission

- [ ] If required by the instructor, run read-only 03 and 05 in the original database and save any additional live screenshots.
- [ ] Confirm exact Kaggle download date/currency if the instructor specifically requires it.
- [ ] Submit the public GitHub Assignment 2 link via the announced course process; ensure lecturer can open it.

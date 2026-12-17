# Assignment 2 — Hotel Booking Demand Analysis

**Author:** Devesh Kanyal | **Roll No.:** 075022

## Problem

Use MongoDB aggregation to analyse hotel booking demand and answer two business questions:

1. Which hotels and booking groups have higher cancellation rates?
2. Which hotels, months and seasons contribute most to estimated accommodation revenue?

## Data source

[Hotel Booking Demand — Kaggle](https://www.kaggle.com/datasets/jessemostipak/hotel-booking-demand) (Jesse Mostipak), based on the [original study by Antonio et al. (2019)](https://doi.org/10.1016/j.dib.2018.11.126). The dataset contains 119,390 bookings for City Hotel and Resort Hotel between July 2015 and August 2017. Download the [original CSV dataset](data/raw/hotel_bookings.csv.gz) (extract with 7-Zip), or see [dataset details and downloads](data/README.md). All 119,390 rows and 32 source fields match the MongoDB raw export after normalising null/date and numeric types.

## Design and preparation

`bookings_raw` contains the original bookings. `bookings_clean` preserves all 119,390 records, handles missing values and adds fields for arrival date, stay length, guest count, lead-time group, season and revenue eligibility. Identical rows are retained because the source has no unique booking identifier. [Cleaning log](docs/cleaning_log.md) | [Data model](docs/data_model.md)

## Run order

1. Extract [bookings_raw.json.gz](data/raw/bookings_raw.json.gz) and import the JSON into `bookings_raw` in a new `Assignment_2_repro` database using Compass.
2. Connect with mongosh and, from the `assignment2` folder, run:

```javascript
use Assignment_2_repro
load("queries/01_quality_checks.js")
load("queries/02_prepare_clean.js")
load("queries/03_analysis.js")
load("queries/04_build_summaries.js")
load("queries/05_final_checks.js")
```

For the existing `Assignment_2` database, use only read-only scripts 01, 03 and 05. Keep Atlas credentials private.

## Expected results

| Metric | Result |
|---|---:|
| Raw and clean bookings | 119,390 each |
| Cancelled bookings | 44,224 |
| Cancellation rate | 37.04% |
| Revenue-eligible bookings | 74,388 |
| Estimated revenue* | 25,986,976.03 |

City Hotel has a higher cancellation rate (41.73%) than Resort Hotel (27.76%). Bookings with 91+ days of lead time have a cancellation rate of 50.65%. Summer 2016 has the highest seasonal estimated revenue in the full-year comparison.

[Analysis results](results/) · [MongoDB screenshots](screenshots/) · [Verification notes](results/verification_notes.md)

## Limitations

*Revenue is an estimate based on average daily rate and booked nights; the source currency was not confirmed. The historical dataset covers only two hotels. The revised scripts were checked against the exports, not freshly run on Atlas.

## Report

[PDF report](075022_DeveshKanyal_Assignment2_Report.pdf) | [Word report](075022_DeveshKanyal_Assignment2_Report.docx)

## AI use

ChatGPT assisted with script development, checking the exported results and drafting the report.

# Assignment 1 — MongoDB Basics & Data Preparation

**Author:** Devesh Kanyal | **Roll No.:** 075022

## Problem

Build and query an e-commerce order and inventory database using MongoDB Atlas. The aim is to model customers, products and orders, clean the data and demonstrate basic MongoDB queries and relationships.

## Data source (synthetic)

The dataset is synthetic and reproducible using [`01_generate_raw.js`](queries/01_generate_raw.js). It covers January–April 2026 and contains 10 deliberately introduced data-quality issues, including a duplicate, missing values, incorrect types, invalid values and a broken reference. Raw and clean data exports are available in [data/](data/).

## Design

The database uses three collections: `customers`, `products` and `orders`. Each order embeds its line items (`items[]`) with the quantity and price at the time of purchase, and references customers and products through their IDs. See the [data model](docs/data_model.md), [data dictionary](docs/data_dictionary.md) and [cleaning log](docs/cleaning_log.md).

## Run order

Connect with mongosh using your own Atlas connection. From the `assignment1` folder, use a fresh reproduction database:

```javascript
use Assignment_1_repro
load("queries/01_generate_raw.js")
load("queries/02_quality_checks.js")
load("queries/03_clean.js")
load("queries/02_quality_checks.js")
load("queries/04_queries.js")
```

To check the existing `Assignment_1` database in Compass, run only scripts 02 and 04. Do not rerun generation or cleaning on the original database. Keep credentials out of the repository.

## Expected results

| Collection | Before | After |
|---|---:|---:|
| Customers | 31 | 30 |
| Products | 20 | 20 |
| Orders | 100 | 100 |
| **Total** | **151** | **150** |

- All documented quality checks have zero remaining violations.
- 40 delivered orders, 31 January orders and 5 customers from Delhi.
- Order totals reconcile to INR 321,200 across all statuses.

[Query results](results/) · [MongoDB screenshots](screenshots/) · [Verification notes](results/verification_notes.md)

## Limitations

The data is synthetic and small, so the results demonstrate MongoDB techniques rather than real retail performance. Total order value is not realised revenue.

## Report

[PDF report](075022_DeveshKanyal_Assignment1_Report.pdf) | [Word report](075022_DeveshKanyal_Assignment1_Report.docx)

## AI use

ChatGPT assisted with synthetic data generation, writing and reviewing scripts, verifying exports and drafting the report. The read-only checks were run in MongoDB Compass.

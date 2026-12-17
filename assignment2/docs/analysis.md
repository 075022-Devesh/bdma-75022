# Two business problems, results, inferences and limitations

## Problem 1 — Booking cancellation management

**Stakeholder:** Reservations / operations manager. **Question:** Which hotels, booking segments and lead-time ranges warrant reconfirmation and capacity review? All valid cancellation flag records count in the denominator (119,390). Cancellation rate = cancelled bookings ÷ eligible bookings × 100. MongoDB uses `$match`, `$group`, `$sum`, `$divide`, `$round` and `$sort`.

### Results

| Hotel | Bookings | Cancelled | Rate |
|---|---:|---:|---:|
| City | 79,330 | 33,102 | 41.73% |
| Resort | 40,060 | 11,122 | 27.76% |
| Overall | 119,390 | 44,224 | 37.04% |

| Lead time | Bookings | Cancelled | Rate |
|---|---:|---:|---:|
| 0–7 days | 19,746 | 1,902 | 9.63% |
| 8–30 days | 18,960 | 5,283 | 27.86% |
| 31–90 days | 29,553 | 11,141 | 37.70% |
| 91+ days | 51,131 | 25,898 | 50.65% |

Groups are high risk among substantial segments (12,097/19,811 = 61.06% overall); City Hotel Groups with 91+ days lead time have 7,499 cancellations in 9,576 records (78.31%). Online TA has the largest absolute cancellation volume, 20,739 (36.72% of 56,477 bookings). Direct has a lower observed rate of 15.34%. Undefined segment has 100% cancellation on only two bookings; avoid conclusions. The non-refund category has 99.36% cancellation, which may reflect selection/process differences, not an effect of the deposit policy.

**Inference / action:** prioritize long-lead group reconfirmation, and test automated reminders for high-volume online bookings. Track net cancellations and guest outcomes in an experiment; don't change deposit policy or overbook solely based on observational percentages. City versus Resort baseline difference is 13.97 percentage points.

## Problem 2 — Estimated revenue and seasonal capacity planning

**Stakeholder:** Revenue manager. **Question:** When and where should staffing and pricing be planned, given hotel, season and channel demand? Include only completed eligible stays: noncancelled Check-Out, positive nights and guests, nonnegative ADR. Estimate revenue as booking ADR × nights, summed across eligible records. Average ADR is booking-weighted rather than room-night-weighted. MongoDB filters eligibility, groups by hotel, segment or time, and sums/averages; 2016 is the only complete calendar year.

| Hotel | Eligible completed bookings | Estimated revenue | Avg ADR | Avg nights |
|---|---:|---:|---:|---:|
| City | 45,833 | 14,385,342.00 | 106.62 | 2.93 |
| Resort | 28,555 | 11,601,634.03 | 92.01 | 4.20 |
| Overall | 74,388 | 25,986,976.03 | 101.01 | 3.42 |

All monetary figures are in source currency units. The highest monthly total in the observed period is August 2017 (1,970,181.60; 3,101 eligible bookings).

| Season (2016 only) | Eligible bookings | Estimated revenue |
|---|---:|---:|
| Winter | 6,610 | 1,405,873.53 |
| Spring | 10,146 | 2,735,750.19 |
| Summer | 9,415 | 4,476,930.87 |
| Autumn | 9,758 | 3,048,150.69 |

Online TA is the largest estimated revenue channel at 13,707,139.09 (52.75% of total) and 35,406 completed eligible records. Resort revenue per eligible booking is 406.29 versus City 313.86, with longer average stays. In 2016 Summer the Resort generated 2,293,293.08 versus City's 2,183,637.79.

**Inference / action:** plan extra summer staffing, particularly at the Resort. Use quieter winter periods to pilot promotion bundles, monitor margins and occupancy if additional data become available. Diversify channel strategy while comparing acquisition costs — the source does not contain commissions.

## Sensitivity and limitations

- Collapsing identical raw patterns would reduce the data from 119,390 to 87,396 observations and change cancellation rate from 37.04% to 27.49%. With no true unique booking ID, deleting identical rows could erase valid bookings. Keep all and disclose sensitivity.
- Excluding two eligible bookings with ADR > 500 reduces the estimate by 1,018.00 to 25,985,958.03; this is a sensitivity test, not a cleaning deletion rule. The maximum raw ADR of 5,400 is already cancelled and excluded.
- Revenue is an estimate, not audited receipts, actual profit, or RevPAR. No room inventory, operating costs, commissions, taxes, final paid amount or confirmed currency supplied. ADR × nights is assigned to arrival month, not split across nights.
- These are historical booking records for only two hotels. Patterns are not causal or generalizable to every hotel or current market. 2015 and 2017 contain partial years.
- Unknown child counts, country, agent and company values limit segmentation. Groups with fewer than 100 records are not ranked in the high-volume multidimensional analysis; the threshold is illustrative.
- No live index execution metrics are claimed. Optional index script is provided for live testing.
- Source includes no original guest or booking identifier; do not treat row count as number of unique guests.

**Outputs:** [original cancellation summary](../results/cancellation_summary.json), [original revenue summary](../results/revenue_summary.json), [full independent grouped results](../results/analysis_results_from_exports.json). Independent results use named flat keys for readability, while MongoDB groups use `_id`. Match on group dimensions rather than order.

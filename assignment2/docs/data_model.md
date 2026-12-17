# Data model and verified dictionary
One document represents one booking record, not a unique guest. MongoDB _id identifies imported documents, not source booking identity. Booking attributes are embedded in a flat document; agent/company are optional source identifiers without supplied entity tables, so referential integrity cannot be verified. Raw → clean → grouped cancellation/revenue summaries. Observed categories and numeric/null counts are listed in results/quality_checks_from_exports.json. The clean document adds ten fields and keeps all original IDs.

| Field | Meaning / type / units |
|---|---|
| hotel | string; hotel category |
| is_canceled | integer; 0/1 |
| lead_time | number; days before arrival |
| arrival_date_year | integer; year |
| arrival_date_month | string; month name |
| arrival_date_week_number | integer; week 1–53 |
| arrival_date_day_of_month | integer; day 1–31 |
| stays_in_weekend_nights | number; nonnegative nights |
| stays_in_week_nights | number; nonnegative nights |
| adults | number; nonnegative guests |
| children | number; guests; four NA strings in raw become null in clean |
| babies | number; nonnegative guests |
| meal | string; meal plan code |
| country | string; country code; 488 missing values become Unknown |
| market_segment | string; booking segment |
| distribution_channel | string; distribution channel |
| is_repeated_guest | integer; 0/1 |
| previous_cancellations | number; count |
| previous_bookings_not_canceled | number; count |
| reserved_room_type | string; room code |
| assigned_room_type | string; room code |
| booking_changes | number; count |
| deposit_type | string; deposit category |
| agent | identifier; nullable |
| company | identifier; nullable |
| days_in_waiting_list | number; days |
| customer_type | string; customer category |
| adr | number; average daily rate; source currency units |
| required_car_parking_spaces | number; count |
| total_of_special_requests | number; count |
| reservation_status | string; Check-Out/Canceled/No-Show |
| reservation_status_date | date; status date |

Derived fields: arrival_date (date), total_nights and total_guests (counts; null if children unknown), lead_time_group and season (categories), cancellation_eligible and revenue_eligible (booleans), zero_guest_flag and negative_adr_flag (booleans), estimated_revenue (numeric source currency units for eligible rows; null for ineligible rows). The source fields are 32 attributes + _id. All ten derived fields were independently checked against the cleaned export.

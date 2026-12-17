# Data dictionary

All fields listed below are required in the cleaned data. Missing data is not part of the intended clean model. Raw errors are deliberate and documented. The JSON files use MongoDB Extended JSON for ObjectIds and dates. Relaxed JSON exports preserve numeric values but do not establish the exact BSON numeric subtype.

## customers

| Field | Type | Meaning | Unit / allowed values | Missing valid? |
|---|---|---|---|---|
| _id | ObjectId | MongoDB document identifier | Unique | No |
| customer_id | String | Business identifier | C001–C030; unique | No |
| name | String | Fictional customer's name | Nonempty text | No |
| city | String | Customer city | Delhi, Mumbai, Dehradun, Bengaluru, Pune, Jaipur | No |
| email | String | Synthetic contact address | customer1@example.com through customer30@example.com | No |

## products

| Field | Type | Meaning | Unit / allowed values | Missing valid? |
|---|---|---|---|---|
| _id | ObjectId | MongoDB document identifier | Unique | No |
| product_id | String | Product business identifier | P001–P020; unique | No |
| product_name | String | Product description | Nonempty text | No |
| category | String | Retail product category | Electronics, Fashion, Home, Stationery | No |
| price | Number | Catalogue unit price | INR, positive; generated integer rupees | No |
| stock | Integer-valued number | Synthetic stock snapshot | Units, >=0 | No |

## orders

| Field | Type | Meaning | Unit / allowed values | Missing valid? |
|---|---|---|---|---|
| _id | ObjectId | MongoDB document identifier | Unique | No |
| order_id | String | Order business identifier | O001–O100; unique | No |
| customer_id | String | Customer reference | Existing customers.customer_id | No |
| order_date | BSON Date | Order date | UTC 2026-01-01 to 2026-04-10 inclusive | No |
| items | Array of objects | Embedded order lines | Two lines per generated order; at least one required | No |
| items.product_id | String | Purchased product reference | Existing products.product_id | No |
| items.quantity | Integer-valued number | Quantity ordered | Units, >0 | No |
| items.unit_price | Number | Order-time price snapshot | INR per unit, >0 | No |
| total_amount | Number | Order value | INR; sum of quantity × unit_price for all lines | No |
| status | String | Synthetic order status | Delivered, Shipped, Pending, Cancelled | No |
| payment_method | String | Selected method | UPI, Card, COD | No |

Stock is a generated catalogue snapshot, not an inventory ledger. Order value includes all statuses, including cancellations; it is not recognized sales revenue or cash received.

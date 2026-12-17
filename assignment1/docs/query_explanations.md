# Queries and results

The table summarises the corresponding MongoDB query outputs independently calculated from the supplied clean exports. Full records are in [query_results_from_exports.json](../results/query_results_from_exports.json). The query script is [04_queries.js](../queries/04_queries.js).

| Query | MongoDB operation | Verified output and meaning |
|---|---|---|
| Q01 | find + sort | 30 customer documents; list the clean customer base. |
| Q02 | city filter | 5 customers in Delhi. |
| Q03 | projection | 20 product names/prices; hides unrelated fields. |
| Q04 | sort descending + limit | Jacket 2499, Speaker 1999, Shoes 1799, Headphones 1499, Power Bank 1299 INR. Power Bank wins the price tie by ID. |
| Q05 | category and price filter | 3 Electronics products above INR 1000. |
| Q06 | countDocuments | 40 Delivered orders. |
| Q07 | date range | 31 orders with January order dates. |
| Q08 | dot notation | 10 orders contain product P001. |
| Q09 | elemMatch | 3 orders contain P001 with quantity at least 2; both tests apply to the same embedded item. |
| Q10 | lookup → unwind → project → sort → limit | First 5 orders with customer name and city; demonstrates references. |
| Q11 | match → unwind → lookup → unwind → sort → project | O001: 2 Headphones at 1499 and 2 Jackets at 2499, total INR 7996. |
| Q12 | group and sort | Delivered 40; Cancelled 20; Pending 20; Shipped 20. Sum = 100. |
| Q13 | map, multiply, sum, group | 100 orders; stored totals = computed line totals = INR 321200 across every status. |

The total is a reconciliation measure, not sales or profit. The fixed algorithm determines the status distribution; do not infer operational performance from synthetic data.

## Viva key ideas
- **find/filter**: selects matching documents. **Projection**: selects fields. **sort/limit**: orders and restricts results.
- **$lookup**: uses a common business ID to add matching related documents. It produces an array. **$unwind** expands that array to one record per match or item.
- **$elemMatch** ensures conditions apply to one array element.
- **$group/$sum** aggregate rows by key or compute totals. **$map** computes a value for each embedded item.
- **$out** writes an aggregation result to a named collection, which is why the reproduction script is guarded against overwriting existing clean collections.
- **Unique index** prevents duplicate IDs; cross-collection reference checks remain necessary.

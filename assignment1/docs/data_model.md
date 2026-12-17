# Dataset and NoSQL model

## Source and scope
Original synthetic data created for this individual educational assignment with AI-assisted generation. No real customers, transactions, or personal contact records were used; example.com addresses are placeholders. The six JSON datasets are included as supplied; sharing the synthetic records for assessment is intended. No external dataset or licence is claimed. The time period is 1 January to 10 April 2026 (UTC), with 100 planned orders, 30 fictional customers and 20 products. The customer and product collections are snapshots.

## Document grain and relationships

| Collection | One document represents | Business key | Relationships |
|---|---|---|---|
| customers | A fictional customer | customer_id | One customer to many orders |
| products | An item in the product catalogue | product_id | One product to many order lines |
| orders | One order and its line items | order_id | References one customer; embeds items |
| customers_raw, products_raw, orders_raw | Original intentionally flawed versions | Same respective keys | Retained as a cleaning baseline |

```mermaid
erDiagram
    CUSTOMERS ||--o{ ORDERS : customer_id
    ORDERS ||--|{ ORDER_ITEMS : embeds
    PRODUCTS ||--o{ ORDER_ITEMS : product_id
    CUSTOMERS {
      string customer_id PK
      string name
      string city
      string email
    }
    PRODUCTS {
      string product_id PK
      string product_name
      number price
      number stock
    }
    ORDERS {
      string order_id PK
      string customer_id FK
      date order_date
      number total_amount
      string status
    }
    ORDER_ITEMS {
      string product_id FK
      number quantity
      number unit_price
    }
```

ORDER_ITEMS is a conceptual nested entity, **not** a separate MongoDB collection. Each order's items array is embedded because lines are read together with their order. Unit price is stored with the order so a later catalogue price change would not rewrite historical order amounts. Customers and product catalogue entries are referenced because they are reused across orders and can change independently. MongoDB does not automatically enforce these references: the validation uses lookup checks. Unique indexes on business IDs prevent duplicate keys in clean collections.

See [sample documents](sample_documents.json) for real examples from the supplied synthetic exports (C001, P001, O001).

## Reproducible generation rules

1. Customers: cycle ten first names, three surnames and six cities to create 30 IDs, C001–C030; email uses the customer number.
2. Products: 20 fixed named items, grouped five per category; integer prices stored in INR; stock = 10 + (product number × 7 mod 90).
3. Orders: 100 sequential IDs and dates, one per day; customer assignments cycle through 30 records. Two products selected using deterministic offsets modulo 20. Quantities use modulo 3 and 2. Status and payment categories cycle through fixed lists.
4. Insert the clean base values into raw collections and deliberately simulate 10 data issues. Exactly one additional document (duplicate customer) is inserted.
5. Copy raw documents to clean collections and repair using original known generation rules; read-only checks compare the before and after datasets.

This dataset is suitable to learn MongoDB querying and modelling; cycles are artificial, so observed distributions do not represent customer behaviour or industry trends. Generated MongoDB ObjectIds will differ when rerun; business IDs and business field values are reproducible.

// Run in Assignment_1 (existing) or Assignment_1_repro (reproduction).
// Read-only. Labels match results/query_results_from_exports.json.
var a = db;
if (!["Assignment_1","Assignment_1_repro"].includes(a.getName()) ||
    a.orders.countDocuments()!==100) {
  throw new Error("Select the completed Assignment_1 database first.");
}
function show(label,result) {
  print(label);
  printjson(result);
}

// 01. View all customers.
show("01_all_customers",a.customers.find({},{_id:0}).sort({customer_id:1}).toArray());

// 02. Filter by city.
show("02_delhi_customers",a.customers.find({city:"Delhi"},{_id:0}).sort({customer_id:1}).toArray());

// 03. Projection: keep only name and price.
show("03_product_projection",a.products.find({},{_id:0,product_name:1,price:1}).sort({product_id:1}).toArray());

// 04. Sort most expensive first; ID breaks price ties.
show("04_top_five_prices",a.products.find({},{_id:0,product_name:1,price:1}).sort({price:-1,product_id:1}).limit(5).toArray());

// 05. Two filter conditions.
show("05_electronics_above_1000",a.products.find({category:"Electronics",price:{$gt:1000}},{_id:0}).sort({product_id:1}).toArray());

// 06. Count delivered orders.
show("06_delivered_count",a.orders.countDocuments({status:"Delivered"}));

// 07. Date range: including Jan 1, excluding Feb 1.
show("07_january_order_ids",a.orders.find({order_date:{$gte:ISODate("2026-01-01"),$lt:ISODate("2026-02-01")}},{_id:0,order_id:1,order_date:1}).sort({order_id:1}).toArray());

// 08. Search within embedded items.
show("08_orders_containing_P001",a.orders.find({"items.product_id":"P001"},{_id:0,order_id:1}).sort({order_id:1}).toArray());

// 09. Both conditions must belong to the same embedded item.
show("09_orders_P001_quantity_ge_2",a.orders.find({items:{$elemMatch:{product_id:"P001",quantity:{$gte:2}}}},{_id:0,order_id:1}).sort({order_id:1}).toArray());

// 10. Join orders and customers using their reference.
show("10_orders_join_customers",a.orders.aggregate([
  {$lookup:{from:"customers",localField:"customer_id",foreignField:"customer_id",as:"customer"}},
  {$unwind:"$customer"},
  {$project:{_id:0,order_id:1,customer_name:"$customer.name",city:"$customer.city",total_amount:1,status:1}},
  {$sort:{order_id:1}},
  {$limit:5}
]).toArray());

// 11. Expand two embedded items then join product names.
show("11_order_O001_product_details",a.orders.aggregate([
  {$match:{order_id:"O001"}},
  {$unwind:{path:"$items",includeArrayIndex:"position"}},
  {$lookup:{from:"products",localField:"items.product_id",foreignField:"product_id",as:"product"}},
  {$unwind:"$product"},
  {$sort:{position:1}},
  {$project:{_id:0,order_id:1,product_name:"$product.product_name",quantity:"$items.quantity",unit_price:"$items.unit_price"}}
]).toArray());

// 12. Count every status. Reconcile to 100 orders.
show("12_order_status_summary",a.orders.aggregate([
  {$group:{_id:"$status",total_orders:{$sum:1}}},
  {$sort:{total_orders:-1,_id:1}}
]).toArray());

// 13. Reconcile the stored total with price multiplied by quantity.
show("13_order_total_reconciliation",a.orders.aggregate([
  {$set:{item_total:{$sum:{$map:{input:"$items",as:"i",in:{$multiply:["$$i.quantity","$$i.unit_price"]}}}}}},
  {$group:{_id:null,order_count:{$sum:1},total_order_amount:{$sum:"$total_amount"},item_total:{$sum:"$item_total"}}},
  {$project:{_id:0}}
]).toArray()[0]);

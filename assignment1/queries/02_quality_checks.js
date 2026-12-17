// Read-only. Select Assignment_1 or Assignment_1_repro with 'use' first.
// Run before and after cleaning. Outputs use the same checks for both copies.
var a = db;
if (!["Assignment_1","Assignment_1_repro"].includes(a.getName())) {
  throw new Error("Select Assignment_1 or Assignment_1_repro first.");
}
var cities = ["Delhi","Mumbai","Dehradun","Bengaluru","Pune","Jaipur"];
var categories = ["Electronics","Fashion","Home","Stationery"];
var statuses = ["Delivered","Shipped","Pending","Cancelled"];
var payments = ["UPI","Card","COD"];
var starts = ISODate("2026-01-01");
var ends = ISODate("2026-04-11");

function extraIds(c, key) {
  var r = c.aggregate([
    {$group:{_id:"$"+key, n:{$sum:1}}},
    {$match:{n:{$gt:1}}},
    {$group:{_id:null, extra:{$sum:{$subtract:["$n",1]}}}}
  ]).toArray();
  return r.length ? r[0].extra : 0;
}

function required(c, fields) {
  return c.countDocuments({$or:fields.map(f=>({[f]:{$in:[null,""]}}))});
}

function broken(c, target, local, foreign, unwindItems) {
  var stages = unwindItems ? [{$unwind:"$items"}] : [];
  stages.push(
    {$lookup:{from:target,localField:local,foreignField:foreign,as:"matches"}},
    {$match:{matches:{$size:0}}},
    {$count:"n"}
  );
  var r = c.aggregate(stages).toArray();
  return r.length ? r[0].n : 0;
}

function quality(suffix) {
  var c = a.getCollection("customers"+suffix);
  var p = a.getCollection("products"+suffix);
  var o = a.getCollection("orders"+suffix);
  var mismatch = o.aggregate([
    {$set:{calculated:{$sum:{$map:{
      input:"$items",as:"item",
      in:{$multiply:["$$item.quantity","$$item.unit_price"]}
    }}}}},
    {$match:{$expr:{$ne:["$total_amount","$calculated"]}}},
    {$count:"n"}
  ]).toArray();
  return {
    customer_records:c.countDocuments(),
    product_records:p.countDocuments(),
    order_records:o.countDocuments(),
    extra_customer_ids:extraIds(c,"customer_id"),
    extra_product_ids:extraIds(p,"product_id"),
    extra_order_ids:extraIds(o,"order_id"),
    invalid_customer_ids:c.countDocuments({customer_id:{$not:/^C(?!000)[0-9]{3}$/}}),
    invalid_product_ids:p.countDocuments({product_id:{$not:/^P(?!000)[0-9]{3}$/}}),
    invalid_order_ids:o.countDocuments({order_id:{$not:/^O(?!000)[0-9]{3}$/}}),
    missing_email:c.countDocuments({email:{$in:[null,""]}}),
    invalid_city:c.countDocuments({city:{$nin:cities}}),
    missing_customer_fields:required(c,["customer_id","name","city","email"]),
    missing_product_fields:required(p,["product_id","product_name","category","price","stock"]),
    missing_order_fields:required(o,["order_id","customer_id","order_date","items","total_amount","status","payment_method"]),
    invalid_price_type:p.countDocuments({price:{$not:{$type:"number"}}}),
    negative_or_zero_price:p.countDocuments({price:{$lte:0}}),
    invalid_stock_type:p.countDocuments({$expr:{$cond:[
      {$isNumber:"$stock"},{$ne:["$stock",{$trunc:"$stock"}]},true
    ]}}),
    negative_stock:p.countDocuments({stock:{$lt:0}}),
    invalid_category:p.countDocuments({category:{$nin:categories}}),
    invalid_date_type:o.countDocuments({order_date:{$not:{$type:"date"}}}),
    date_outside_scope:o.countDocuments({order_date:{$type:"date"},$or:[
      {order_date:{$lt:starts}},{order_date:{$gte:ends}}
    ]}),
    invalid_status:o.countDocuments({status:{$nin:statuses}}),
    invalid_payment:o.countDocuments({payment_method:{$nin:payments}}),
    broken_customer_references:broken(o,"customers"+suffix,"customer_id","customer_id",false),
    broken_product_references:broken(o,"products"+suffix,"items.product_id","product_id",true),
    empty_items:o.countDocuments({"items.0":{$exists:false}}),
    invalid_item_quantity_orders:o.countDocuments({$or:[
      {items:{$elemMatch:{quantity:{$not:{$type:"number"}}}}},
      {"items.quantity":{$lte:0}},
      {$expr:{$anyElementTrue:[{$map:{input:"$items",as:"i",in:{$cond:[
        {$isNumber:"$$i.quantity"},{$ne:["$$i.quantity",{$trunc:"$$i.quantity"}]},true
      ]}}}]}}
    ]}),
    invalid_unit_price_orders:o.countDocuments({$or:[
      {items:{$elemMatch:{unit_price:{$not:{$type:"number"}}}}},
      {"items.unit_price":{$lte:0}}
    ]}),
    invalid_total_type:o.countDocuments({total_amount:{$not:{$type:"number"}}}),
    total_mismatch_orders:mismatch.length ? mismatch[0].n : 0
  };
}
print("BEFORE CLEANING");
printjson(quality("_raw"));

if (["customers","products","orders"].every(n=>a.getCollectionNames().includes(n))) {
  print("AFTER CLEANING");
  printjson(quality(""));
  print("CLEAN DATA RANGES");
  printjson(a.products.aggregate([{$group:{_id:null,min_price:{$min:"$price"},max_price:{$max:"$price"},min_stock:{$min:"$stock"},max_stock:{$max:"$stock"}}}]).toArray());
  printjson(a.orders.aggregate([{$group:{_id:null,min_order:{$min:"$total_amount"},max_order:{$max:"$total_amount"}}}]).toArray());
  print("INDEX DEFINITIONS (live evidence)");
  ["customers","products","orders"].forEach(n=>printjson({collection:n,indexes:a.getCollection(n).getIndexes()}));
}

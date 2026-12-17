// Reproduce preparation ONLY in Assignment_1_repro, not the original database.
var a = db.getSiblingDB("Assignment_1_repro");
if (a.customers_raw.countDocuments()!==31 || a.products_raw.countDocuments()!==20 || a.orders_raw.countDocuments()!==100) {
  throw new Error("Expected raw dataset is missing or has unexpected counts.");
}
if (["customers","products","orders"].some(n=>a.getCollectionNames().includes(n))) {
  throw new Error("Clean collections already exist. No changes made.");
}

// Preserve raw documents.
a.customers_raw.aggregate([{$out:"customers"}]).toArray();
a.products_raw.aggregate([{$out:"products"}]).toArray();
a.orders_raw.aggregate([{$out:"orders"}]).toArray();

// Retain one identical C001 record. Match the original workflow's retained copy.
var firstC001 = a.customers.find({customer_id:"C001"}).sort({_id:1}).limit(1).toArray()[0];
a.customers.deleteOne({_id:firstC001._id});
a.customers.updateOne({customer_id:"C005"},{$set:{email:"customer5@example.com"}});
a.customers.updateMany({city:"mumbai"},{$set:{city:"Mumbai"}});

a.products.updateMany({price:{$type:"string"}},[{$set:{price:{$toInt:"$price"}}}]);
a.products.updateOne({product_id:"P006"},{$set:{stock:52}});
a.products.updateMany({category:"electronics"},{$set:{category:"Electronics"}});

a.orders.updateMany({order_date:{$type:"string"}},[{$set:{order_date:{$toDate:"$order_date"}}}]);
a.orders.updateOne({order_id:"O010"},{$set:{customer_id:"C010"}});
a.orders.updateOne({order_id:"O015"},{$set:{"items.0.quantity":1}});
// Restorations use known synthetic generation rules, not guesses about actual customers.
a.orders.updateMany({},[{$set:{total_amount:{$sum:{$map:{
  input:"$items",as:"item",in:{$multiply:["$$item.quantity","$$item.unit_price"]}
}}}}}]);

a.customers.createIndex({customer_id:1},{unique:true});
a.products.createIndex({product_id:1},{unique:true});
a.orders.createIndex({order_id:1},{unique:true});

printjson({customers:a.customers.countDocuments(),products:a.products.countDocuments(),orders:a.orders.countDocuments()});

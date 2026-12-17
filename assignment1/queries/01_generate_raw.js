// Run only in a NEW database named Assignment_1_repro.
// Generates the same fictional business values as the supplied raw exports.
var a = db.getSiblingDB("Assignment_1_repro");
var rawNames = ["customers_raw", "products_raw", "orders_raw"];
if (a.getCollectionNames().length !== 0) {
  throw new Error("Reproduction database already exists. Keep your data; use a fresh database name.");
}

var firstNames = ["Aarav","Vivaan","Aditya","Arjun","Rohan","Ishaan","Kabir","Rahul","Ananya","Diya"];
var lastNames = ["Sharma","Verma","Gupta"];
var cities = ["Delhi","Mumbai","Dehradun","Bengaluru","Pune","Jaipur"];

var customers = [];
for (var i = 1; i <= 30; i++) {
  customers.push({
    customer_id: "C" + String(i).padStart(3, "0"),
    name: firstNames[(i - 1) % 10] + " " + lastNames[Math.floor((i - 1) / 10)],
    city: cities[(i - 1) % 6],
    email: "customer" + i + "@example.com"
  });
}
a.customers_raw.insertMany(customers);

var productNames = ["Headphones","Keyboard","Mouse","Speaker","Power Bank",
  "T-Shirt","Jeans","Jacket","Shoes","Cap","Water Bottle","Lunch Box",
  "Table Lamp","Bedsheet","Coffee Mug","Notebook","Pen Set","Backpack",
  "Calculator","Desk Organizer"];
var categories = ["Electronics","Fashion","Home","Stationery"];
var prices = [1499,899,599,1999,1299,499,1199,2499,1799,299,399,599,999,1299,249,149,199,899,499,349];

var products = [];
for (var i = 1; i <= 20; i++) {
  products.push({
    product_id: "P" + String(i).padStart(3, "0"),
    product_name: productNames[i - 1],
    category: categories[Math.floor((i - 1) / 5)],
    price: prices[i - 1],
    stock: 10 + (i * 7) % 90
  });
}
a.products_raw.insertMany(products);

var statuses = ["Delivered","Delivered","Shipped","Pending","Cancelled"];
var payments = ["UPI","Card","COD"];
var orders = [];
for (var i = 1; i <= 100; i++) {
  var p1 = products[(i - 1) % 20];
  var p2 = products[(i + 6) % 20];
  var qty1 = 1 + i % 3;
  var qty2 = 1 + i % 2;
  orders.push({
    order_id: "O" + String(i).padStart(3, "0"),
    customer_id: customers[(i - 1) % 30].customer_id,
    order_date: new Date(Date.UTC(2026, 0, i)),
    items: [
      {product_id:p1.product_id, quantity:qty1, unit_price:p1.price},
      {product_id:p2.product_id, quantity:qty2, unit_price:p2.price}
    ],
    total_amount: qty1 * p1.price + qty2 * p2.price,
    status: statuses[(i - 1) % 5],
    payment_method: payments[(i - 1) % 3]
  });
}
a.orders_raw.insertMany(orders);

// Intentional demonstration issues; not real-world data collection errors.
a.customers_raw.insertOne({customer_id:"C001",name:"Aarav Sharma",city:"Delhi",email:"customer1@example.com"});
a.customers_raw.updateOne({customer_id:"C005"}, {$unset:{email:""}});
a.customers_raw.updateOne({customer_id:"C008"}, {$set:{city:"mumbai"}});
a.products_raw.updateOne({product_id:"P003"}, {$set:{price:"599"}});
a.products_raw.updateOne({product_id:"P006"}, {$set:{stock:-10}});
a.products_raw.updateOne({product_id:"P002"}, {$set:{category:"electronics"}});
a.orders_raw.updateOne({order_id:"O004"}, {$set:{order_date:"2026-01-04"}});
a.orders_raw.updateOne({order_id:"O010"}, {$set:{customer_id:"C999"}});
a.orders_raw.updateOne({order_id:"O015"}, {$set:{"items.0.quantity":-2}});
a.orders_raw.updateOne({order_id:"O020"}, {$set:{total_amount:100}});

printjson({customers_raw:a.customers_raw.countDocuments(),products_raw:a.products_raw.countDocuments(),orders_raw:a.orders_raw.countDocuments()});

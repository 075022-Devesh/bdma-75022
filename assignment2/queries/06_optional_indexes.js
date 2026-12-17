// OPTIONAL: demonstrate query performance on Assignment_2_repro only.
// Run before and after, and compare returned/documents/keys examined.
// No performance improvement is claimed until measured on a live MongoDB cluster.
{
  const a = db;
  if (a.getName() !== "Assignment_2_repro") throw new Error("Use Assignment_2_repro only.");
  const c = a.bookings_clean;
  const filter = { cancellation_eligible: true, hotel: "City Hotel", lead_time_group: "91+ days" };
  print("BEFORE"); printjson(c.find(filter).explain("executionStats"));
  c.createIndex({ cancellation_eligible: 1, hotel: 1, lead_time_group: 1 });
  c.createIndex({ revenue_eligible: 1, arrival_date: 1 });
  print("AFTER"); printjson(c.find(filter).explain("executionStats"));
  printjson(c.getIndexes());
}

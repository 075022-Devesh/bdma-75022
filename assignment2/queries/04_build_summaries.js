// Re-create the two materialized summary collections in the reproduction DB.
{
  const a = db;
  if (a.getName() !== "Assignment_2_repro") throw new Error("Use Assignment_2_repro to protect original collections.");
  const c = a.bookings_clean;
  if (c.countDocuments() !== 119390) throw new Error("Prepare the full clean collection first.");
  c.aggregate([
    { $match: { cancellation_eligible: true } },
    { $group: { _id: { hotel: "$hotel", segment: "$market_segment" },
      total_bookings: { $sum: 1 }, cancelled_bookings: { $sum: "$is_canceled" } } },
    { $set: { cancellation_rate: { $round: [{ $multiply: [100, { $divide: ["$cancelled_bookings", "$total_bookings"] }] }, 2] } } },
    { $out: "cancellation_summary" }
  ]).toArray();
  c.aggregate([
    { $match: { revenue_eligible: true } },
    { $group: { _id: { hotel: "$hotel", year: "$arrival_date_year", month: "$arrival_date_month" },
      completed_bookings: { $sum: 1 }, total_revenue: { $sum: "$estimated_revenue" },
      average_adr: { $avg: "$adr" }, total_nights: { $sum: "$total_nights" } } },
    { $set: { total_revenue: { $round: ["$total_revenue", 2] }, average_adr: { $round: ["$average_adr", 2] } } },
    { $out: "revenue_summary" }
  ]).toArray();
  printjson({ cancellation_groups: a.cancellation_summary.countDocuments(), revenue_groups: a.revenue_summary.countDocuments() });
}

// Read-only verification against completed MongoDB database.
{
  const a = db;
  if (!["Assignment_2", "Assignment_2_repro"].includes(a.getName())) throw new Error("Select Assignment_2 or Assignment_2_repro.");
  const c = a.bookings_clean;
  printjson({
    raw: a.bookings_raw.countDocuments(), clean: c.countDocuments(),
    null_children: c.countDocuments({ children: null }),
    null_total_guests: c.countDocuments({ total_guests: null }),
    unknown_country: c.countDocuments({ country: "Unknown" }),
    null_agent: c.countDocuments({ agent: null }), null_company: c.countDocuments({ company: null }),
    invalid_arrival_date_type: c.countDocuments({ arrival_date: { $not: { $type: "date" } } }),
    invalid_cancellation_flag: c.countDocuments({ is_canceled: { $nin: [0, 1] } }),
    invalid_revenue_eligible: c.countDocuments({ revenue_eligible: true, $or: [
      { is_canceled: { $ne: 0 } }, { reservation_status: { $ne: "Check-Out" } },
      { total_nights: { $lte: 0 } }, { total_guests: null }, { total_guests: { $lte: 0 } },
      { adr: { $lt: 0 } }, { estimated_revenue: null }
    ] }),
    ineligible_with_amount: c.countDocuments({ revenue_eligible: false, estimated_revenue: { $ne: null } })
  });
  for (const f of ["adr","lead_time","total_nights","total_guests","children"]) {
    printjson({ field: f, non_numeric: c.countDocuments({ [f]: { $not: { $type: "number" } } }) });
  }
  for (const f of ["hotel","market_segment","deposit_type","reservation_status","arrival_date_month","lead_time_group","season"]) {
    printjson({ field: f, categories: c.distinct(f) });
  }
  printjson(c.aggregate([{ $group: { _id: null, first: { $min: "$arrival_date" }, last: { $max: "$arrival_date" } } }]).toArray());
  printjson(c.aggregate([{ $match: { cancellation_eligible: true } }, { $group: { _id: null, bookings: { $sum: 1 }, cancelled: { $sum: "$is_canceled" } } }]).toArray());
  printjson(c.aggregate([{ $match: { revenue_eligible: true } }, { $group: { _id: null, bookings: { $sum: 1 }, revenue: { $sum: "$estimated_revenue" } } }]).toArray());
  printjson(a.cancellation_summary.aggregate([{ $group: { _id: null, groups: { $sum: 1 }, bookings: { $sum: "$total_bookings" }, cancelled: { $sum: "$cancelled_bookings" } } }]).toArray());
  printjson(a.revenue_summary.aggregate([{ $group: { _id: null, groups: { $sum: 1 }, completed_bookings: { $sum: "$completed_bookings" }, revenue: { $sum: "$total_revenue" } } }]).toArray());
  printjson(c.getIndexes());
}

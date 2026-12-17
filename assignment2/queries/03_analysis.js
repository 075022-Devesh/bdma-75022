// Two business problems — MongoDB aggregation, read only on existing or reproduction DB.
{
  const a = db;
  if (!["Assignment_2", "Assignment_2_repro"].includes(a.getName())) throw new Error("Select the assignment database.");
  const c = a.bookings_clean;
  if (c.countDocuments() !== 119390) throw new Error("Select the complete bookings_clean collection.");
  function show(label, pipeline) {
    print(label);
    printjson(c.aggregate(pipeline, { allowDiskUse: true }).toArray());
  }

  // Problem 1: which hotel, lead time and channel have the greatest cancellation risk?
  function cancellation(key) {
    return [
      { $match: { cancellation_eligible: true } },
      { $group: { _id: key, total_bookings: { $sum: 1 }, cancelled_bookings: { $sum: "$is_canceled" } } },
      { $set: { cancellation_rate: { $round: [
        { $multiply: [100, { $divide: ["$cancelled_bookings", "$total_bookings"] }] }, 2
      ] } } },
      { $sort: { cancellation_rate: -1, total_bookings: -1, _id: 1 } }
    ];
  }
  show("cancellation_overall", cancellation(null));
  show("cancellation_by_hotel", cancellation("$hotel"));
  show("cancellation_by_lead_time", cancellation("$lead_time_group"));
  show("cancellation_by_segment", cancellation("$market_segment"));
  show("cancellation_by_deposit", cancellation("$deposit_type"));
  show("cancellation_by_hotel_segment", cancellation({ hotel: "$hotel", segment: "$market_segment" }));
  show("cancellation_high_volume_groups", [
    ...cancellation({ hotel: "$hotel", segment: "$market_segment", lead_time: "$lead_time_group" }),
    { $match: { total_bookings: { $gte: 100 } } }, { $limit: 10 }
  ]);

  // Problem 2: estimated accommodation revenue by month, hotel, season and channel.
  function revenue(key, filter = {}) {
    return [
      { $match: { revenue_eligible: true, ...filter } },
      { $group: {
        _id: key, completed_bookings: { $sum: 1 },
        total_revenue: { $sum: "$estimated_revenue" },
        average_adr: { $avg: "$adr" },
        total_nights: { $sum: "$total_nights" },
        average_stay: { $avg: "$total_nights" },
        average_revenue_per_booking: { $avg: "$estimated_revenue" }
      } },
      { $set: {
        total_revenue: { $round: ["$total_revenue", 2] },
        average_adr: { $round: ["$average_adr", 2] },
        average_stay: { $round: ["$average_stay", 2] },
        average_revenue_per_booking: { $round: ["$average_revenue_per_booking", 2] }
      } },
      { $sort: { total_revenue: -1, _id: 1 } }
    ];
  }
  show("revenue_overall", revenue(null));
  show("revenue_by_hotel", revenue("$hotel"));
  show("revenue_by_segment", revenue("$market_segment"));
  show("revenue_by_hotel_month", revenue({ hotel: "$hotel", year: "$arrival_date_year", month: "$arrival_date_month" }));
  show("revenue_by_month", [...revenue({ $dateToString: { format: "%Y-%m", date: "$arrival_date" } }), { $sort: { _id: 1 } }]);
  show("revenue_by_season_2016", revenue("$season", { arrival_date_year: 2016 }));
  show("revenue_by_hotel_season_2016", revenue({ hotel: "$hotel", season: "$season" }, { arrival_date_year: 2016 }));
  show("revenue_top_countries", [...revenue("$country", { country: { $ne: "Unknown" } }), { $limit: 10 }]);

  // Sensitivity: unlike the main analysis, collapse identical raw-field patterns.
  print("duplicate_pattern_sensitivity");
  printjson(a.bookings_raw.aggregate([
    { $project: { _id: 0 } },
    { $group: { _id: "$$ROOT", copies: { $sum: 1 } } },
    { $group: { _id: null, original_records: { $sum: "$copies" }, distinct_patterns: { $sum: 1 },
      original_cancelled: { $sum: { $multiply: ["$copies", "$_id.is_canceled"] } },
      distinct_cancelled: { $sum: "$_id.is_canceled" } } },
    { $set: {
      original_cancel_rate: { $round: [{ $multiply: [100, { $divide: ["$original_cancelled", "$original_records"] }] }, 2] },
      distinct_pattern_cancel_rate: { $round: [{ $multiply: [100, { $divide: ["$distinct_cancelled", "$distinct_patterns"] }] }, 2] }
    } }
  ], { allowDiskUse: true }).toArray());

  show("high_adr_sensitivity", [
    { $match: { revenue_eligible: true } },
    { $group: { _id: null, original_revenue: { $sum: "$estimated_revenue" },
      revenue_without_adr_over_500: { $sum: { $cond: [{ $lte: ["$adr", 500] }, "$estimated_revenue", 0] } },
      adr_over_500_eligible: { $sum: { $cond: [{ $gt: ["$adr", 500] }, 1, 0] } } } },
    { $set: { original_revenue: { $round: ["$original_revenue", 2] },
      revenue_without_adr_over_500: { $round: ["$revenue_without_adr_over_500", 2] } } }
  ]);
}

// Assignment 2 — read-only raw data quality checks. Run in mongosh.
{
  const a = db;
  if (!["Assignment_2", "Assignment_2_repro"].includes(a.getName())) throw new Error("Select Assignment_2 or Assignment_2_repro first.");
  const raw = a.bookings_raw;
  if (!raw.countDocuments()) throw new Error("Import bookings_raw first.");
  printjson({ records: raw.countDocuments(), hotels: raw.distinct("hotel") });

  // Missing values in each raw field (null, blank, NA or NULL).
  const missing = {};
  for (const field of Object.keys(raw.findOne()).filter(k => k !== "_id")) {
    missing[field] = raw.countDocuments({ [field]: { $in: [null, "", "NA", "NULL"] } });
  }
  printjson(missing);

  // Do not delete identical patterns: there is no original booking ID.
  printjson(raw.aggregate([
    { $project: { _id: 0 } },
    { $group: { _id: "$$ROOT", copies: { $sum: 1 } } },
    { $match: { copies: { $gt: 1 } } },
    { $group: { _id: null, duplicate_groups: { $sum: 1 },
        extra_identical_records: { $sum: { $subtract: ["$copies", 1] } } } }
  ], { allowDiskUse: true }).toArray());

  printjson({
    negative_lead_time: raw.countDocuments({ lead_time: { $lt: 0 } }),
    negative_adr: raw.countDocuments({ adr: { $lt: 0 } }),
    invalid_cancellation_flag: raw.countDocuments({ is_canceled: { $nin: [0, 1] } }),
    negative_weekend_nights: raw.countDocuments({ stays_in_weekend_nights: { $lt: 0 } }),
    negative_weekday_nights: raw.countDocuments({ stays_in_week_nights: { $lt: 0 } }),
    zero_night_bookings: raw.countDocuments({ stays_in_weekend_nights: 0, stays_in_week_nights: 0 }),
    zero_guest_bookings: raw.countDocuments({ adults: 0, children: 0, babies: 0 }),
    zero_adr: raw.countDocuments({ adr: 0 })
  });
  printjson(raw.find({}, { _id: 0, hotel: 1, adr: 1, market_segment: 1, is_canceled: 1 })
    .sort({ adr: -1 }).limit(5).toArray());
}

// Reproduce the actual exported preparation in a separate database.
// CAUTION: $out replaces bookings_clean in Assignment_2_repro only.
{
  const a = db;
  if (a.getName() !== "Assignment_2_repro") throw new Error("Select Assignment_2_repro to protect the original database.");
  const raw = a.bookings_raw;
  if (raw.countDocuments() !== 119390) throw new Error("Import the complete raw export (119390 documents).");
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  raw.aggregate([
    // NA children become null, not zero. Preserve unknown agency/company IDs.
    { $set: {
      children: { $convert: { input: "$children", to: "int", onError: null, onNull: null } },
      country: { $cond: [
        { $in: [{ $ifNull: ["$country", ""] }, ["", "NA", "NULL"]] }, "Unknown", "$country"
      ] }
    } },
    { $set: {
      total_nights: { $add: ["$stays_in_weekend_nights", "$stays_in_week_nights"] },
      total_guests: { $add: ["$adults", "$children", "$babies"] },
      arrival_date: { $dateFromParts: {
        year: "$arrival_date_year",
        month: { $add: [1, { $indexOfArray: [months, "$arrival_date_month"] }] },
        day: "$arrival_date_day_of_month", timezone: "UTC"
      } },
      lead_time_group: { $switch: { branches: [
        { case: { $lte: ["$lead_time", 7] }, then: "0-7 days" },
        { case: { $lte: ["$lead_time", 30] }, then: "8-30 days" },
        { case: { $lte: ["$lead_time", 90] }, then: "31-90 days" }
      ], default: "91+ days" } },
      season: { $switch: { branches: [
        { case: { $in: ["$arrival_date_month", ["December", "January", "February"]] }, then: "Winter" },
        { case: { $in: ["$arrival_date_month", ["March", "April", "May"]] }, then: "Spring" },
        { case: { $in: ["$arrival_date_month", ["June", "July", "August"]] }, then: "Summer" }
      ], default: "Autumn" } }
    } },
    { $set: {
      zero_guest_flag: { $eq: ["$total_guests", 0] },
      negative_adr_flag: { $lt: ["$adr", 0] },
      cancellation_eligible: { $in: ["$is_canceled", [0, 1]] },
      revenue_eligible: { $and: [
        { $eq: ["$is_canceled", 0] }, { $eq: ["$reservation_status", "Check-Out"] },
        { $gt: ["$total_nights", 0] }, { $gt: ["$total_guests", 0] },
        { $gte: ["$adr", 0] }
      ] }
    } },
    { $set: { estimated_revenue: { $cond: [
      "$revenue_eligible", { $multiply: ["$adr", "$total_nights"] }, null
    ] } } },
    { $out: "bookings_clean" }
  ], { allowDiskUse: true }).toArray();

  printjson({
    raw: raw.countDocuments(), clean: a.bookings_clean.countDocuments(),
    cancellation_eligible: a.bookings_clean.countDocuments({ cancellation_eligible: true }),
    revenue_eligible: a.bookings_clean.countDocuments({ revenue_eligible: true })
  });
}

# Dataset source and data files

**Dataset:** Hotel Booking Demand, Kaggle adaptation by Jesse Mostipak: https://www.kaggle.com/datasets/jessemostipak/hotel-booking-demand.

**Original source:** Antonio, N., de Almeida, A., & Nunes, L. (2019). *Hotel booking demand datasets*. Data in Brief, 22, 41–49. https://doi.org/10.1016/j.dib.2018.11.126 (open-access article: https://pmc.ncbi.nlm.nih.gov/articles/PMC6297060/).

The Kaggle page credits Thomas Mock and Antoine Bichat for the TidyTuesday adaptation. The original article declares CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/); the Kaggle adaptation is reported as CC BY 4.0 as well. Data was de-identified at source. Cite the original authors and Kaggle adaptation when using the data. The original CSV supplied by the student is now included in lossless gzip form. A row-by-row comparison of all 119,390 rows and 32 source fields against the raw MongoDB JSON export found no mismatches after normalising nulls, dates and numeric types. The CSV's SHA-256 is recorded in the manifest. The exact Kaggle download date remains unverified.

- 40,060 Resort Hotel records and 79,330 City Hotel records.
- Arrival date range: 1 July 2015 through 31 August 2017.
- 32 original booking attributes plus MongoDB-generated `_id`; 10 derived fields in the clean export.
- The source does not state a currency in the provided exports or in the ADR definition. Amounts are reported in source currency units (not INR or independently confirmed EUR).
- One record = one booking event. There is no supplied unique booking ID / guest identity.

## Download the original dataset or restore the MongoDB exports

| File | Content | Document count |
|---|---|---:|
| [raw/hotel_bookings.csv.gz](raw/hotel_bookings.csv.gz) | Original student-supplied Kaggle CSV, losslessly compressed; extracts to `hotel_bookings.csv` | 119,390 |
| [raw/bookings_raw.json.gz](raw/bookings_raw.json.gz) | Original exported raw JSON array, losslessly compressed | 119,390 |
| [clean/bookings_clean.json.gz](clean/bookings_clean.json.gz) | Original exported prepared JSON array, losslessly compressed | 119,390 |
| [raw/bookings_raw_sample.json](raw/bookings_raw_sample.json) | 23 actual raw documents, including anomalies | 23 |
| [clean/bookings_clean_sample.json](clean/bookings_clean_sample.json) | Same documents after preparation | 23 |

The original JSON arrays are about 116 MB and 153 MB. They are included in gzip format because direct JSON files exceed GitHub's 100 MiB individual-file limit. Gzip is lossless: the decompressed bytes exactly match the supplied exports. See [export_manifest.json](export_manifest.json) for SHA-256, original byte counts, compressed byte counts and document counts.

For Windows: click the gzip file on GitHub, choose Download raw file, then use 7-Zip → Extract Here. Import the extracted JSON in Compass as an Extended JSON array (ObjectId and date fields retain BSON meaning). The small JSON samples are for inspection only; do not use them for full-population analysis.

To use the original CSV, download `raw/hotel_bookings.csv.gz` above and extract it to `hotel_bookings.csv` (or download from Kaggle). Import it into a new `bookings_raw` collection. Ensure date and numeric types are recognized and expected missing values are preserved. Because Compass CSV type inference can differ across installations, reproducing with the included raw MongoDB JSON is preferable.

## Preparation changes

MongoDB raw is immutable. The prepared export normalizes four `children: "NA"` values to null, labels 488 missing countries as Unknown, adds 10 derived fields and preserves all rows and original IDs. See the [cleaning log](../docs/cleaning_log.md).

export type RoomType =
  | "Standard"
  | "Deluxe"
  | "Family"
  | "Executive"
  | "Suite"
  | "Presidential";

export interface RateCell {
  median: number;
  mean: number;
  std: number;
  p10: number;
  p90: number;
}

export const PROJECT_META = {
  title: "Bangladesh Hotel Bookings Analytics",
  subtitle: "Programming for Data Science (Section A) — Final Project",
  teamIds: ["24-58050-2", "24-60296-3", "25-60676-1", "25-61192-1"],
  rawRows: 1_700_000,
  cleanedRows: 1_658_644,
  totalRevenueBdt: 42_471_581_207,
  medianRateBdt: 7_425,
  meanRateBdt: 8_611,
  cancellationRatePct: 12.06,
  cancelledCount: 200_048,
  keptCount: 1_458_596,
  meanNights: 3.2,
  meanRating: 3.94,
  meanLeadTimeDays: 59.5,
  modelSampleSize: 300_000,
};

export const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export const PEAK_MONTHS = new Set([1, 2, 11, 12]);

export const ROOM_TYPES_ORDERED: RoomType[] = [
  "Standard",
  "Deluxe",
  "Family",
  "Executive",
  "Suite",
  "Presidential",
];

export const HOTELS = [
  { name: "Port City Chattogram", bookings: 331_162, cancelRate: 11.95 },
  { name: "Riverside Khulna", bookings: 330_348, cancelRate: 12.08 },
  { name: "Sea Pearl Cox's Bazar", bookings: 330_066, cancelRate: 12.09 },
  { name: "Hill View Sylhet", bookings: 329_486, cancelRate: 12.08 },
  { name: "Grand Palace Dhaka", bookings: 329_177, cancelRate: 12.11 },
];

export const BOOKING_CHANNELS = [
  { channel: "Booking.com", bookings: 357_938, cancelRate: 12.07 },
  { channel: "Direct", bookings: 292_150, cancelRate: 12.1 },
  { channel: "Agoda", bookings: 243_995, cancelRate: 11.97 },
  { channel: "Walk-in", bookings: 162_500, cancelRate: 12.08 },
  { channel: "Corporate", bookings: 162_445, cancelRate: 12.03 },
  { channel: "Travel Agent", bookings: 146_565, cancelRate: 12.14 },
  { channel: "Phone", bookings: 130_197, cancelRate: 12.18 },
  { channel: "Expedia", bookings: 129_967, cancelRate: 11.94 },
];

export const PAYMENT_METHODS = [
  { method: "Credit Card", bookings: 405_700 },
  { method: "Cash", bookings: 288_642 },
  { method: "bKash", bookings: 258_447 },
  { method: "Debit Card", bookings: 187_577 },
  { method: "Online", bookings: 187_541 },
  { method: "Bank Transfer", bookings: 155_936 },
  { method: "Nagad", bookings: 125_224 },
];

export const ROOM_TYPE_STATS: Array<{
  roomType: RoomType;
  count: number;
  median: number;
  mean: number;
  p25: number;
  p75: number;
  std: number;
  cancelRate: number;
  meanRating: number;
}> = [
  {
    roomType: "Standard",
    count: 580_271,
    median: 4_725,
    mean: 4_870,
    p25: 4_382,
    p75: 5_334,
    std: 657,
    cancelRate: 12.13,
    meanRating: 3.94,
  },
  {
    roomType: "Deluxe",
    count: 464_940,
    median: 7_348,
    mean: 7_573,
    p25: 6_814,
    p75: 8_295,
    std: 1_023,
    cancelRate: 12.01,
    meanRating: 3.94,
  },
  {
    roomType: "Family",
    count: 199_201,
    median: 9_456,
    mean: 9_746,
    p25: 8_768,
    p75: 10_686,
    std: 1_314,
    cancelRate: 12.05,
    meanRating: 3.94,
  },
  {
    roomType: "Executive",
    count: 165_974,
    median: 10_498,
    mean: 10_822,
    p25: 9_738,
    p75: 11_859,
    std: 1_461,
    cancelRate: 12.05,
    meanRating: 3.94,
  },
  {
    roomType: "Suite",
    count: 198_374,
    median: 12_609,
    mean: 12_994,
    p25: 11_691,
    p75: 14_243,
    std: 1_755,
    cancelRate: 12.06,
    meanRating: 3.94,
  },
  {
    roomType: "Presidential",
    count: 49_884,
    median: 31_462,
    mean: 32_466,
    p25: 29_217,
    p75: 35_564,
    std: 4_392,
    cancelRate: 11.85,
    meanRating: 3.93,
  },
];

export const MONTHLY_TRENDS = [
  { month: 1, name: "Jan", bookings: 140_719, medianRate: 8_809, meanRate: 9_941, cancelRate: 12.18, isPeak: true },
  { month: 2, name: "Feb", bookings: 128_209, medianRate: 8_816, meanRate: 9_945, cancelRate: 12.13, isPeak: true },
  { month: 3, name: "Mar", bookings: 140_980, medianRate: 7_051, meanRate: 7_945, cancelRate: 12.15, isPeak: false },
  { month: 4, name: "Apr", bookings: 136_144, medianRate: 7_041, meanRate: 7_950, cancelRate: 12.01, isPeak: false },
  { month: 5, name: "May", bookings: 140_781, medianRate: 7_042, meanRate: 7_971, cancelRate: 12.06, isPeak: false },
  { month: 6, name: "Jun", bookings: 136_917, medianRate: 7_049, meanRate: 7_957, cancelRate: 12.09, isPeak: false },
  { month: 7, name: "Jul", bookings: 141_017, medianRate: 7_045, meanRate: 7_975, cancelRate: 12.03, isPeak: false },
  { month: 8, name: "Aug", bookings: 140_947, medianRate: 7_039, meanRate: 7_956, cancelRate: 12.03, isPeak: false },
  { month: 9, name: "Sep", bookings: 136_062, medianRate: 7_051, meanRate: 7_936, cancelRate: 12.15, isPeak: false },
  { month: 10, name: "Oct", bookings: 140_445, medianRate: 7_041, meanRate: 7_953, cancelRate: 11.95, isPeak: false },
  { month: 11, name: "Nov", bookings: 135_852, medianRate: 8_816, meanRate: 9_961, cancelRate: 12.06, isPeak: true },
  { month: 12, name: "Dec", bookings: 140_571, medianRate: 8_816, meanRate: 9_945, cancelRate: 11.89, isPeak: true },
];

export const RATE_MATRIX: Record<RoomType, Record<number, RateCell>> = {
  Standard: {
    1: { median: 5625, mean: 5626, std: 448, p10: 5053, p90: 6201 },
    2: { median: 5623, mean: 5623, std: 450, p10: 5044, p90: 6201 },
    3: { median: 4501, mean: 4501, std: 359, p10: 4044, p90: 4960 },
    4: { median: 4500, mean: 4501, std: 358, p10: 4044, p90: 4959 },
    5: { median: 4505, mean: 4503, std: 361, p10: 4037, p90: 4963 },
    6: { median: 4501, mean: 4501, std: 361, p10: 4036, p90: 4964 },
    7: { median: 4498, mean: 4500, std: 359, p10: 4040, p90: 4959 },
    8: { median: 4502, mean: 4502, std: 363, p10: 4036, p90: 4967 },
    9: { median: 4500, mean: 4500, std: 357, p10: 4044, p90: 4957 },
    10: { median: 4500, mean: 4500, std: 361, p10: 4037, p90: 4963 },
    11: { median: 5626, mean: 5626, std: 450, p10: 5049, p90: 6201 },
    12: { median: 5625, mean: 5624, std: 451, p10: 5046, p90: 6204 },
  },
  Deluxe: {
    1: { median: 8744, mean: 8749, std: 704, p10: 7853, p90: 9657 },
    2: { median: 8752, mean: 8750, std: 701, p10: 7847, p90: 9646 },
    3: { median: 6995, mean: 6998, std: 559, p10: 6283, p90: 7712 },
    4: { median: 7002, mean: 7000, std: 563, p10: 6278, p90: 7713 },
    5: { median: 6992, mean: 6994, std: 559, p10: 6281, p90: 7713 },
    6: { median: 7001, mean: 7001, std: 558, p10: 6287, p90: 7714 },
    7: { median: 7000, mean: 6998, std: 557, p10: 6284, p90: 7709 },
    8: { median: 6997, mean: 6998, std: 559, p10: 6288, p90: 7713 },
    9: { median: 7009, mean: 7004, std: 559, p10: 6294, p90: 7722 },
    10: { median: 7001, mean: 7002, std: 561, p10: 6286, p90: 7723 },
    11: { median: 8747, mean: 8747, std: 697, p10: 7852, p90: 9637 },
    12: { median: 8751, mean: 8751, std: 702, p10: 7849, p90: 9660 },
  },
  Family: {
    1: { median: 11218, mean: 11225, std: 897, p10: 10088, p90: 12382 },
    2: { median: 11246, mean: 11248, std: 886, p10: 10118, p90: 12383 },
    3: { median: 9006, mean: 9010, std: 723, p10: 8095, p90: 9940 },
    4: { median: 8994, mean: 8997, std: 721, p10: 8076, p90: 9926 },
    5: { median: 9000, mean: 9002, std: 717, p10: 8093, p90: 9920 },
    6: { median: 9015, mean: 9016, std: 718, p10: 8099, p90: 9934 },
    7: { median: 8994, mean: 9002, std: 716, p10: 8089, p90: 9924 },
    8: { median: 9003, mean: 9001, std: 713, p10: 8083, p90: 9907 },
    9: { median: 8996, mean: 8997, std: 723, p10: 8071, p90: 9928 },
    10: { median: 9005, mean: 9002, std: 725, p10: 8076, p90: 9937 },
    11: { median: 11255, mean: 11253, std: 896, p10: 10112, p90: 12390 },
    12: { median: 11259, mean: 11264, std: 903, p10: 10110, p90: 12426 },
  },
  Executive: {
    1: { median: 12483, mean: 12489, std: 995, p10: 11213, p90: 13764 },
    2: { median: 12502, mean: 12502, std: 1003, p10: 11215, p90: 13791 },
    3: { median: 10001, mean: 9998, std: 806, p10: 8974, p90: 11025 },
    4: { median: 9998, mean: 10002, std: 796, p10: 8991, p90: 11025 },
    5: { median: 10007, mean: 9997, std: 804, p10: 8956, p90: 11021 },
    6: { median: 9985, mean: 9995, std: 794, p10: 8987, p90: 11012 },
    7: { median: 10011, mean: 10003, std: 796, p10: 8977, p90: 11007 },
    8: { median: 10007, mean: 10000, std: 797, p10: 8967, p90: 11017 },
    9: { median: 10003, mean: 10003, std: 801, p10: 8982, p90: 11029 },
    10: { median: 10003, mean: 10005, std: 798, p10: 8983, p90: 11039 },
    11: { median: 12505, mean: 12504, std: 1001, p10: 11214, p90: 13776 },
    12: { median: 12497, mean: 12504, std: 996, p10: 11235, p90: 13772 },
  },
  Suite: {
    1: { median: 15009, mean: 15010, std: 1196, p10: 13467, p90: 16551 },
    2: { median: 15000, mean: 15004, std: 1204, p10: 13453, p90: 16546 },
    3: { median: 11984, mean: 11987, std: 961, p10: 10759, p90: 13226 },
    4: { median: 12010, mean: 12012, std: 959, p10: 10784, p90: 13234 },
    5: { median: 12010, mean: 12002, std: 960, p10: 10771, p90: 13228 },
    6: { median: 12011, mean: 12014, std: 954, p10: 10794, p90: 13228 },
    7: { median: 11998, mean: 11992, std: 963, p10: 10745, p90: 13217 },
    8: { median: 12015, mean: 12016, std: 960, p10: 10785, p90: 13250 },
    9: { median: 12001, mean: 12000, std: 964, p10: 10772, p90: 13243 },
    10: { median: 12004, mean: 12010, std: 959, p10: 10801, p90: 13248 },
    11: { median: 15007, mean: 15002, std: 1191, p10: 13451, p90: 16531 },
    12: { median: 15015, mean: 15000, std: 1200, p10: 13457, p90: 16529 },
  },
  Presidential: {
    1: { median: 37525, mean: 37525, std: 3011, p10: 33653, p90: 41353 },
    2: { median: 37525, mean: 37554, std: 2976, p10: 33714, p90: 41359 },
    3: { median: 30011, mean: 29968, std: 2399, p10: 26897, p90: 32996 },
    4: { median: 29961, mean: 29991, std: 2367, p10: 27053, p90: 33033 },
    5: { median: 29994, mean: 29981, std: 2394, p10: 26905, p90: 33092 },
    6: { median: 29985, mean: 30002, std: 2374, p10: 26935, p90: 33058 },
    7: { median: 30087, mean: 30055, std: 2358, p10: 26934, p90: 33061 },
    8: { median: 30085, mean: 30050, std: 2367, p10: 26993, p90: 33098 },
    9: { median: 29912, mean: 29944, std: 2402, p10: 26866, p90: 32990 },
    10: { median: 29964, mean: 29973, std: 2446, p10: 26810, p90: 33030 },
    11: { median: 37535, mean: 37537, std: 2989, p10: 33622, p90: 41393 },
    12: { median: 37558, mean: 37559, std: 2961, p10: 33770, p90: 41362 },
  },
};

export interface StatTestRow {
  feature: string;
  test: "Chi-square" | "Mann-Whitney U";
  pValue: number;
  effectSize: string;
  significantBonferroni: boolean;
  note: string;
}

export const RQ1_STAT_TESTS: StatTestRow[] = [
  { feature: "booking_channel", test: "Chi-square", pValue: 0.5485, effectSize: "V = 0.0020", significantBonferroni: false, note: "Independent of cancellation" },
  { feature: "room_type", test: "Chi-square", pValue: 0.3253, effectSize: "V = 0.0019", significantBonferroni: false, note: "Independent of cancellation" },
  { feature: "hotel_name", test: "Chi-square", pValue: 0.4046, effectSize: "V = 0.0018", significantBonferroni: false, note: "Independent of cancellation" },
  { feature: "payment_method", test: "Chi-square", pValue: 0.5748, effectSize: "V = 0.0019", significantBonferroni: false, note: "Independent of cancellation" },
  { feature: "nationality", test: "Chi-square", pValue: 0.5224, effectSize: "V = 0.0028", significantBonferroni: false, note: "Independent of cancellation" },
  { feature: "city", test: "Chi-square", pValue: 0.1377, effectSize: "V = 0.0049", significantBonferroni: false, note: "Independent of cancellation" },
  { feature: "gender", test: "Chi-square", pValue: 0.9982, effectSize: "V = 0.0001", significantBonferroni: false, note: "Independent of cancellation" },
  { feature: "special_request", test: "Chi-square", pValue: 0.5954, effectSize: "V = 0.0018", significantBonferroni: false, note: "Independent of cancellation" },
  { feature: "source_report", test: "Chi-square", pValue: 0.7841, effectSize: "V = 0.0002", significantBonferroni: false, note: "Report-1 vs Report-2 identical" },
  { feature: "lead_time", test: "Mann-Whitney U", pValue: 0.9954, effectSize: "Median 60 vs 60d", significantBonferroni: false, note: "Identical distribution" },
  { feature: "nights", test: "Mann-Whitney U", pValue: 0.9822, effectSize: "Median 3 vs 3", significantBonferroni: false, note: "Identical distribution" },
  { feature: "room_rate_per_night", test: "Mann-Whitney U", pValue: 0.0883, effectSize: "৳7,413 vs ৳7,426", significantBonferroni: false, note: "Negligible difference" },
  { feature: "discount_pct", test: "Mann-Whitney U", pValue: 0.8134, effectSize: "Median 5% vs 5%", significantBonferroni: false, note: "Identical distribution" },
  { feature: "age", test: "Mann-Whitney U", pValue: 0.1776, effectSize: "Median 35 vs 35", significantBonferroni: false, note: "Identical distribution" },
  { feature: "num_guests", test: "Mann-Whitney U", pValue: 0.0158, effectSize: "Median 3 vs 3 (Δ 0.006)", significantBonferroni: false, note: "Fails Bonferroni (α=0.0033)" },
];

export const RQ2_MODELS = [
  {
    model: "Dummy Baseline",
    cvRocAuc: 0.5,
    cvRocSd: 0.0,
    testRocAuc: 0.5,
    testPrAuc: 0.121,
    testF1: 0.0,
    verdict: "Always predicts 'Not Cancelled' (87.9% accuracy, 0 recall)",
  },
  {
    model: "Logistic Regression",
    cvRocAuc: 0.499,
    cvRocSd: 0.003,
    testRocAuc: 0.501,
    testPrAuc: 0.121,
    testF1: 0.196,
    verdict: "Random-guess ROC-AUC; F1 comes solely from class balancing",
  },
  {
    model: "Random Forest",
    cvRocAuc: 0.499,
    cvRocSd: 0.004,
    testRocAuc: 0.5,
    testPrAuc: 0.12,
    testF1: 0.102,
    verdict: "No learnable booking-time signal in the dataset",
  },
];

export const RQ3_MODELS = [
  {
    model: "Mean Baseline",
    cvR2: 0.0,
    testR2: 0.0,
    testMae: 3_275,
    testRmse: 5_177,
  },
  {
    model: "Linear Regression",
    cvR2: 0.934,
    testR2: 0.934,
    testMae: 947,
    testRmse: 1_334,
  },
  {
    model: "Random Forest",
    cvR2: 0.976,
    testR2: 0.976,
    testMae: 548,
    testRmse: 799,
  },
];

export const RQ3_PERMUTATION_IMPORTANCE = [
  { feature: "room_type", dropInR2: 1.8964 },
  { feature: "checkin_month", dropInR2: 0.0896 },
  { feature: "booking_channel", dropInR2: 0.0 },
  { feature: "hotel_name", dropInR2: 0.0 },
  { feature: "city", dropInR2: 0.0 },
  { feature: "discount_pct", dropInR2: 0.0 },
  { feature: "nights", dropInR2: 0.0 },
  { feature: "lead_time", dropInR2: 0.0 },
];

export const CLEANING_STEPS = [
  { step: "Raw Combined Reports", rows: 1_700_000, detail: "Report-1 + Report-2 joined; phone & email PII removed" },
  { step: "Normalize Text & Hidden Blanks", rows: 1_700_000, detail: "Stripped whitespace; mapped NULL/N/A/-/?/unknown to NaN" },
  { step: "Standardize Labels & Currency", rows: 1_700_000, detail: "Unified room types (Dlx→Deluxe), bKash, and BDT strings" },
  { step: "Parse 6 Date Formats & Fix Swaps", rows: 1_700_000, detail: "Repaired inverted check-in/check-out dates & recomputed nights" },
  { step: "Remove Duplicates & Impossible Values", rows: 1_658_644, detail: "41,356 duplicate/corrupt rows dropped; 0 duplicate booking_ids" },
];

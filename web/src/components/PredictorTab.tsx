"use client";

import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  BOOKING_CHANNELS,
  HOTELS,
  MONTH_NAMES,
  PEAK_MONTHS,
  RATE_MATRIX,
  ROOM_TYPES_ORDERED,
  RQ3_MODELS,
  RQ3_PERMUTATION_IMPORTANCE,
  type RoomType,
} from "@/data/hotelData";

interface ApiPrediction {
  prediction: {
    predictedNightlyBdt: number;
    medianNightlyBdt: number;
    interval80LowBdt: number;
    interval80HighBdt: number;
    isPeakSeason: boolean;
    offPeakReferenceBdt: number;
    peakReferenceBdt: number;
    grossTotalBdt: number;
    discountAmountBdt: number;
    netTotalBdt: number;
  };
}

const formatBdt = (n: number) => `৳${Math.round(n).toLocaleString("en-US")}`;

export function PredictorTab() {
  const [roomType, setRoomType] = useState<RoomType>("Deluxe");
  const [checkinMonth, setCheckinMonth] = useState<number>(12);
  const [nights, setNights] = useState<number>(3);
  const [discountPct, setDiscountPct] = useState<number>(5);
  const [hotelName, setHotelName] = useState<string>(HOTELS[0].name);
  const [bookingChannel, setBookingChannel] = useState<string>(BOOKING_CHANNELS[0].channel);
  const [leadTime, setLeadTime] = useState<number>(45);
  const [apiResult, setApiResult] = useState<ApiPrediction | null>(null);
  const [syncing, setSyncing] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    setSyncing(true);
    fetch("/api/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        roomType,
        checkinMonth,
        nights,
        discountPct,
        hotelName,
        bookingChannel,
        leadTime,
      }),
    })
      .then((res) => res.json())
      .then((data: ApiPrediction) => {
        if (active) setApiResult(data);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setSyncing(false);
      });
    return () => {
      active = false;
    };
  }, [roomType, checkinMonth, nights, discountPct, hotelName, bookingChannel, leadTime]);

  const localCell = RATE_MATRIX[roomType][checkinMonth];
  const offPeakRef = RATE_MATRIX[roomType][6].mean;
  const peakRef = RATE_MATRIX[roomType][12].mean;
  const predNightly = apiResult?.prediction.predictedNightlyBdt ?? localCell.mean;
  const p10 = apiResult?.prediction.interval80LowBdt ?? localCell.p10;
  const p90 = apiResult?.prediction.interval80HighBdt ?? localCell.p90;
  const grossTotal = apiResult?.prediction.grossTotalBdt ?? Math.round(predNightly * nights);
  const discountAmt = apiResult?.prediction.discountAmountBdt ?? Math.round(grossTotal * (discountPct / 100));
  const netTotal = apiResult?.prediction.netTotalBdt ?? grossTotal - discountAmt;
  const isPeak = PEAK_MONTHS.has(checkinMonth);

  const seasonalChartData = MONTH_NAMES.map((m, idx) => {
    const monthNum = idx + 1;
    return {
      month: m,
      rate: RATE_MATRIX[roomType][monthNum].mean,
      isSelected: monthNum === checkinMonth,
      isPeak: PEAK_MONTHS.has(monthNum),
    };
  });

  return (
    <div className="space-y-12">
      {/* Intro */}
      <div className="max-w-2xl">
        <p className="font-mono text-[11px] tracking-wider text-[#C2410C] uppercase">
          RQ3 · Interactive Pricing Model
        </p>
        <h2 className="font-editorial mt-1 text-2xl font-medium text-[#1C1917] sm:text-3xl">
          Nightly Rate Estimator
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
          Adjust room tier and check-in month below to query our live{" "}
          <code className="font-mono text-xs text-[#1C1917]">/api/predict</code>{" "}
          endpoint, backed by the Random Forest model (Test R² = 0.976, MAE ৳548).
        </p>
      </div>

      {/* Main Calculator Grid */}
      <div className="grid grid-cols-1 gap-8 border-t border-[#E2DCD2] pt-8 lg:grid-cols-12">
        {/* Controls Column */}
        <div className="space-y-6 lg:col-span-5">
          {/* Room Type */}
          <div>
            <label className="block font-mono text-[11px] tracking-wider text-[#57534E] uppercase">
              Room Category
            </label>
            <div className="mt-2 grid grid-cols-3 gap-1.5">
              {ROOM_TYPES_ORDERED.map((rt) => {
                const active = roomType === rt;
                return (
                  <button
                    key={rt}
                    type="button"
                    onClick={() => setRoomType(rt)}
                    className={`cursor-pointer border px-2.5 py-2 text-xs font-medium transition ${
                      active
                        ? "border-[#1C1917] bg-[#1C1917] text-[#FAF8F5]"
                        : "border-[#D6D0C4] bg-white text-[#44403C] hover:border-[#1C1917]"
                    }`}
                  >
                    {rt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Check-in Month */}
          <div>
            <div className="flex items-baseline justify-between">
              <label className="font-mono text-[11px] tracking-wider text-[#57534E] uppercase">
                Check-in Month
              </label>
              <span className="text-[11px] text-[#C2410C]">
                Nov–Feb = +25% winter peak
              </span>
            </div>
            <div className="mt-2 grid grid-cols-6 gap-1.5">
              {MONTH_NAMES.map((m, idx) => {
                const mNum = idx + 1;
                const peak = PEAK_MONTHS.has(mNum);
                const active = checkinMonth === mNum;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setCheckinMonth(mNum)}
                    className={`cursor-pointer border py-1.5 text-xs font-medium transition ${
                      active
                        ? peak
                          ? "border-[#C2410C] bg-[#C2410C] text-white"
                          : "border-[#1E3A5F] bg-[#1E3A5F] text-white"
                        : peak
                          ? "border-[#E7C6B6] bg-[#FDF4EF] text-[#9A3412] hover:border-[#C2410C]"
                          : "border-[#D6D0C4] bg-white text-[#44403C] hover:border-[#1C1917]"
                    }`}
                  >
                    {m}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sliders */}
          <div className="grid grid-cols-2 gap-6 pt-1">
            <div>
              <div className="flex justify-between text-xs">
                <label htmlFor="nights-slider" className="text-[#57534E]">
                  Length of stay
                </label>
                <span className="font-mono font-medium text-[#1C1917]">
                  {nights} {nights === 1 ? "night" : "nights"}
                </span>
              </div>
              <input
                id="nights-slider"
                type="range"
                min={1}
                max={14}
                value={nights}
                onChange={(e) => setNights(Number(e.target.value))}
                className="mt-2.5 w-full"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <label htmlFor="discount-slider" className="text-[#57534E]">
                  Discount
                </label>
                <span className="font-mono font-medium text-[#1C1917]">
                  {discountPct}%
                </span>
              </div>
              <input
                id="discount-slider"
                type="range"
                min={0}
                max={20}
                step={5}
                value={discountPct}
                onChange={(e) => setDiscountPct(Number(e.target.value))}
                className="mt-2.5 w-full"
              />
            </div>
          </div>

          {/* Non-driving controls */}
          <div className="border-t border-[#E2DCD2] pt-5">
            <p className="font-mono text-[11px] tracking-wider text-[#78716C] uppercase">
              Control Variables (Zero Price Impact)
            </p>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="hotel-select" className="block text-xs text-[#57534E]">
                  Property
                </label>
                <select
                  id="hotel-select"
                  value={hotelName}
                  onChange={(e) => setHotelName(e.target.value)}
                  className="mt-1 w-full border border-[#D6D0C4] bg-white px-2.5 py-1.5 text-xs text-[#1C1917] focus:border-[#1C1917] focus:outline-none"
                >
                  {HOTELS.map((h) => (
                    <option key={h.name} value={h.name}>
                      {h.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="channel-select" className="block text-xs text-[#57534E]">
                  Channel
                </label>
                <select
                  id="channel-select"
                  value={bookingChannel}
                  onChange={(e) => setBookingChannel(e.target.value)}
                  className="mt-1 w-full border border-[#D6D0C4] bg-white px-2.5 py-1.5 text-xs text-[#1C1917] focus:border-[#1C1917] focus:outline-none"
                >
                  {BOOKING_CHANNELS.map((c) => (
                    <option key={c.channel} value={c.channel}>
                      {c.channel}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mt-3">
              <div className="flex justify-between text-xs">
                <label htmlFor="leadtime-slider" className="text-[#57534E]">
                  Booking lead time
                </label>
                <span className="font-mono text-[#57534E]">{leadTime} days</span>
              </div>
              <input
                id="leadtime-slider"
                type="range"
                min={0}
                max={120}
                value={leadTime}
                onChange={(e) => setLeadTime(Number(e.target.value))}
                className="mt-2 w-full"
              />
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-[#78716C] italic">
              Try changing hotel, channel, or lead time — the estimate stays
              fixed, illustrating our RQ3 finding that permutation importance
              for these variables is essentially zero.
            </p>
          </div>
        </div>

        {/* Output Column */}
        <div className="space-y-6 lg:col-span-7">
          <div className="border border-[#D6D0C4] bg-white p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#ECE7DD] pb-4">
              <div>
                <p className="font-mono text-[11px] tracking-wider text-[#78716C] uppercase">
                  Estimated Nightly Rate · {roomType} ({MONTH_NAMES[checkinMonth - 1]})
                </p>
                <p className="font-editorial mt-2 tabular-nums text-4xl font-medium text-[#1C1917] sm:text-5xl">
                  {formatBdt(predNightly)}
                  <span className="ml-2 font-sans text-sm font-normal text-[#78716C]">
                    per night
                  </span>
                </p>
              </div>
              <span
                className={`font-mono text-xs font-medium ${
                  isPeak ? "text-[#C2410C]" : "text-[#1E3A5F]"
                }`}
              >
                {isPeak ? "Winter Peak (×1.25)" : "Off-Peak (×1.00)"}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="space-y-1.5 text-xs">
                <p className="font-mono text-[11px] text-[#78716C] uppercase">
                  Model Uncertainty
                </p>
                <p className="text-[#292524]">
                  80% empirical range (P10–P90):{" "}
                  <strong className="font-mono tabular-nums">
                    {formatBdt(p10)} – {formatBdt(p90)}
                  </strong>
                </p>
                <p className="text-[#78716C]">
                  Off-peak avg {formatBdt(offPeakRef)} vs Peak avg{" "}
                  {formatBdt(peakRef)} (+{formatBdt(peakRef - offPeakRef)})
                </p>
                <p className="pt-1 font-mono text-[11px] text-[#A8A29E]">
                  {syncing ? "Querying /api/predict…" : "Synced with /api/predict · R² = 0.976"}
                </p>
              </div>

              <div className="border-t border-[#ECE7DD] pt-3 text-xs sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
                <p className="font-mono text-[11px] text-[#78716C] uppercase">
                  Stay Breakdown
                </p>
                <div className="mt-2 space-y-1.5">
                  <div className="flex justify-between text-[#57534E]">
                    <span>
                      {nights} {nights === 1 ? "night" : "nights"} ×{" "}
                      {formatBdt(predNightly)}
                    </span>
                    <span className="font-mono tabular-nums text-[#1C1917]">
                      {formatBdt(grossTotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#57534E]">
                    <span>Discount ({discountPct}%)</span>
                    <span className="font-mono tabular-nums text-[#15803D]">
                      −{formatBdt(discountAmt)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#ECE7DD] pt-1.5 text-sm font-semibold text-[#1C1917]">
                    <span>Total Estimate</span>
                    <span className="font-mono tabular-nums">
                      {formatBdt(netTotal)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 12-Month Bar Strip */}
            <div className="mt-6 border-t border-[#ECE7DD] pt-5">
              <p className="font-mono text-[11px] text-[#78716C] uppercase">
                12-Month Rate Curve — {roomType}
              </p>
              <div className="mt-2 h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={seasonalChartData}
                    margin={{ top: 8, right: 4, left: -12, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="2 4" stroke="#E7E2D9" vertical={false} />
                    <XAxis
                      dataKey="month"
                      tick={{ fontSize: 11, fill: "#57534E" }}
                      axisLine={{ stroke: "#D6D0C4" }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 11, fill: "#57534E" }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `৳${(v / 1000).toFixed(0)}k`}
                    />
                    <Tooltip
                      formatter={(v: number) => [formatBdt(v), "Predicted Rate"]}
                      contentStyle={{
                        borderRadius: "4px",
                        border: "1px solid #D6D0C4",
                        backgroundColor: "#FAF8F5",
                        fontSize: "12px",
                      }}
                    />
                    <Bar dataKey="rate" maxBarSize={24}>
                      {seasonalChartData.map((entry) => (
                        <Cell
                          key={entry.month}
                          fill={
                            entry.isSelected
                              ? "#1C1917"
                              : entry.isPeak
                                ? "#C2410C"
                                : "#94A3B8"
                          }
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <p className="mt-4 border-l-2 border-[#9F1239] pl-3 text-xs leading-relaxed text-[#57534E]">
              <strong className="text-[#1C1917]">Cancellation baseline:</strong>{" "}
              12.06% across all bookings regardless of inputs (RQ1/RQ2
              ROC-AUC = 0.500).
            </p>
          </div>
        </div>
      </div>

      {/* Model Benchmarks & Permutation Importance */}
      <div className="grid grid-cols-1 gap-10 border-t border-[#E2DCD2] pt-10 lg:grid-cols-2">
        <div>
          <span className="font-mono text-[11px] text-[#78716C] uppercase">
            Table 1 · Regression Evaluation
          </span>
          <h3 className="font-editorial mt-0.5 text-xl font-medium text-[#1C1917]">
            Model comparison on 300k sample
          </h3>
          <table className="mt-4 w-full border-y border-[#1C1917] text-left text-xs">
            <thead>
              <tr className="border-b border-[#D6D0C4] font-mono text-[11px] text-[#57534E]">
                <th className="py-2.5 font-medium">Model</th>
                <th className="py-2.5 text-right font-medium">CV R²</th>
                <th className="py-2.5 text-right font-medium">Test R²</th>
                <th className="py-2.5 text-right font-medium">MAE</th>
                <th className="py-2.5 text-right font-medium">RMSE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E2D9]">
              {RQ3_MODELS.map((m) => (
                <tr
                  key={m.model}
                  className={m.model === "Random Forest" ? "bg-[#F4F0E8] font-medium" : ""}
                >
                  <td className="py-2.5 text-[#1C1917]">{m.model}</td>
                  <td className="py-2.5 text-right font-mono tabular-nums">{m.cvR2.toFixed(3)}</td>
                  <td className="py-2.5 text-right font-mono tabular-nums">{m.testR2.toFixed(3)}</td>
                  <td className="py-2.5 text-right font-mono tabular-nums">{formatBdt(m.testMae)}</td>
                  <td className="py-2.5 text-right font-mono tabular-nums">{formatBdt(m.testRmse)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-xs leading-relaxed text-[#57534E]">
            Random Forest outperforms Linear Regression because the +25% winter
            lift is multiplicative—adding ৳7,500 to Presidential rooms versus
            ৳1,125 to Standard rooms.
          </p>
        </div>

        <div>
          <span className="font-mono text-[11px] text-[#78716C] uppercase">
            Figure 3 · Feature Drivers
          </span>
          <h3 className="font-editorial mt-0.5 text-xl font-medium text-[#1C1917]">
            Permutation importance (drop in R²)
          </h3>
          <div className="mt-4 h-52 w-full border border-[#E2DCD2] bg-white p-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={RQ3_PERMUTATION_IMPORTANCE}
                layout="vertical"
                margin={{ top: 0, right: 16, left: 10, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="2 4" stroke="#E7E2D9" horizontal={false} />
                <XAxis
                  type="number"
                  tick={{ fontSize: 11, fill: "#57534E" }}
                  axisLine={{ stroke: "#D6D0C4" }}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="feature"
                  tick={{ fontSize: 11, fill: "#1C1917", fontFamily: "var(--font-mono)" }}
                  axisLine={false}
                  tickLine={false}
                  width={108}
                />
                <Tooltip
                  formatter={(v: number) => [v.toFixed(4), "R² drop"]}
                  contentStyle={{
                    borderRadius: "4px",
                    border: "1px solid #D6D0C4",
                    backgroundColor: "#FAF8F5",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="dropInR2" fill="#C2410C" maxBarSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

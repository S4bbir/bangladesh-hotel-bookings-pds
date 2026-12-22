"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowRight } from "lucide-react";
import {
  BOOKING_CHANNELS,
  CLEANING_STEPS,
  HOTELS,
  MONTHLY_TRENDS,
  PAYMENT_METHODS,
  PROJECT_META,
  ROOM_TYPE_STATS,
} from "@/data/hotelData";

const formatBdt = (n: number) => `৳${n.toLocaleString("en-US")}`;

export function OverviewTab({ onGoPredict }: { onGoPredict: () => void }) {
  return (
    <div className="space-y-12">
      {/* Typographic stat strip — no icon boxes */}
      <section className="grid grid-cols-2 gap-y-6 border-y border-[#E2DCD2] py-6 sm:grid-cols-4 sm:divide-x sm:divide-[#E2DCD2]">
        <div className="sm:pr-6">
          <p className="font-mono text-[11px] tracking-wider text-[#78716C] uppercase">
            Cleaned Records
          </p>
          <p className="font-editorial mt-1.5 tabular-nums text-3xl font-medium text-[#1C1917]">
            1.66M
          </p>
          <p className="mt-1 text-xs text-[#78716C]">
            1,658,644 of 1.70M raw rows
          </p>
        </div>

        <div className="sm:px-6">
          <p className="font-mono text-[11px] tracking-wider text-[#78716C] uppercase">
            Gross Volume
          </p>
          <p className="font-editorial mt-1.5 tabular-nums text-3xl font-medium text-[#1C1917]">
            ৳42.5B
          </p>
          <p className="mt-1 text-xs text-[#78716C]">
            Avg {PROJECT_META.meanNights} nights · {PROJECT_META.meanRating}/5 rating
          </p>
        </div>

        <div className="sm:px-6">
          <p className="font-mono text-[11px] tracking-wider text-[#78716C] uppercase">
            Median Rate
          </p>
          <p className="font-editorial mt-1.5 tabular-nums text-3xl font-medium text-[#1C1917]">
            {formatBdt(PROJECT_META.medianRateBdt)}
          </p>
          <p className="mt-1 text-xs text-[#78716C]">
            +25% in winter (Nov–Feb)
          </p>
        </div>

        <div className="sm:pl-6">
          <p className="font-mono text-[11px] tracking-wider text-[#78716C] uppercase">
            Cancellations
          </p>
          <p className="font-editorial mt-1.5 tabular-nums text-3xl font-medium text-[#9F1239]">
            12.06%
          </p>
          <p className="mt-1 text-xs text-[#78716C]">
            Uniform across all features
          </p>
        </div>
      </section>

      {/* Three Research Questions in plain editorial prose */}
      <section className="grid grid-cols-1 gap-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="font-mono text-[11px] tracking-wider text-[#C2410C] uppercase">
            Summary of Findings
          </p>
          <h2 className="font-editorial mt-2 text-2xl leading-snug font-medium text-[#1C1917]">
            One clean pricing rule, and one honest null result.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
            After merging and scrubbing two raw hotel reports, we tested three
            research questions using statistical hypothesis tests and 5-fold
            cross-validated models on 300,000-row samples.
          </p>
          <button
            type="button"
            onClick={onGoPredict}
            className="mt-5 inline-flex cursor-pointer items-center gap-1.5 border-b border-[#1C1917] pb-0.5 text-sm font-medium text-[#1C1917] transition hover:border-[#C2410C] hover:text-[#C2410C]"
          >
            Open interactive rate estimator
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="divide-y divide-[#E2DCD2] border-t border-[#E2DCD2] md:col-span-8 md:border-t-0">
          <div className="py-4 first:pt-0">
            <p className="font-mono text-[11px] text-[#78716C] uppercase">
              RQ1 · Is cancellation linked to booking details?
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[#292524]">
              <strong>No.</strong> Every categorical feature fails Chi-square
              independence testing (all Cramér&apos;s V &lt; 0.005, p &gt; 0.13), and
              numeric features show virtually identical medians between kept and
              cancelled bookings.
            </p>
          </div>
          <div className="py-4">
            <p className="font-mono text-[11px] text-[#78716C] uppercase">
              RQ2 · Can we predict cancellations at booking time?
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[#292524]">
              <strong>Not from these fields.</strong> Both Logistic Regression
              (ROC-AUC 0.501) and Random Forest (0.500) perform identically to a
              coin-flip baseline. Predicting cancellations requires guest
              history or deposit data that isn&apos;t in the exports.
            </p>
          </div>
          <div className="py-4 pb-0">
            <p className="font-mono text-[11px] text-[#C2410C] uppercase">
              RQ3 · What drives the nightly room rate?
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[#292524]">
              <strong>Room tier and winter season explain 97.6% of variance.</strong>{" "}
              A Random Forest regressor reaches Test R² = 0.976 (MAE ৳548).
              Rates jump exactly +25% from November through February, while
              hotel, city, and booking channel add zero predictive power.
            </p>
          </div>
        </div>
      </section>

      {/* Figure 1 & Figure 2 */}
      <section className="grid grid-cols-1 gap-10 border-t border-[#E2DCD2] pt-10 lg:grid-cols-2">
        {/* Monthly Seasonality */}
        <figure>
          <figcaption className="mb-4">
            <span className="font-mono text-[11px] text-[#78716C] uppercase">
              Figure 1 · Seasonality
            </span>
            <h3 className="font-editorial mt-0.5 text-xl font-medium text-[#1C1917]">
              Nightly rates step up 25% during winter peak
            </h3>
            <p className="mt-1 text-xs text-[#57534E]">
              Median (bars) and mean (line) nightly rate in BDT by check-in
              month. Terracotta bars mark the Nov–Feb peak season.
            </p>
          </figcaption>

          <div className="h-64 w-full border border-[#E2DCD2] bg-white p-4">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={MONTHLY_TRENDS}
                margin={{ top: 8, right: 8, left: -8, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="2 4" stroke="#E7E2D9" vertical={false} />
                <XAxis
                  dataKey="name"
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
                  formatter={(value: number, name: string) => [
                    formatBdt(value),
                    name === "medianRate" ? "Median" : "Mean",
                  ]}
                  contentStyle={{
                    borderRadius: "4px",
                    border: "1px solid #D6D0C4",
                    backgroundColor: "#FAF8F5",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="medianRate" name="medianRate" maxBarSize={26}>
                  {MONTHLY_TRENDS.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={entry.isPeak ? "#C2410C" : "#1E3A5F"}
                    />
                  ))}
                </Bar>
                <Line
                  type="monotone"
                  dataKey="meanRate"
                  name="meanRate"
                  stroke="#1C1917"
                  strokeWidth={1.75}
                  dot={{ r: 2.5, fill: "#1C1917" }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 font-mono text-[11px] text-[#78716C]">
            Peak median: ৳8,816 · Off-peak median: ৳7,045 · N = 1,658,644
          </p>
        </figure>

        {/* Room Type Rates */}
        <figure>
          <figcaption className="mb-4">
            <span className="font-mono text-[11px] text-[#78716C] uppercase">
              Figure 2 · Room Tiers
            </span>
            <h3 className="font-editorial mt-0.5 text-xl font-medium text-[#1C1917]">
              Presidential suites price at 6.7× Standard rooms
            </h3>
            <p className="mt-1 text-xs text-[#57534E]">
              Median nightly rate across the six standardized room categories.
              Room tier alone drives nearly all variance in RQ3.
            </p>
          </figcaption>

          <div className="h-64 w-full border border-[#E2DCD2] bg-white p-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={ROOM_TYPE_STATS}
                layout="vertical"
                margin={{ top: 4, right: 20, left: 10, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="2 4" stroke="#E7E2D9" horizontal={false} />
                <XAxis
                  type="number"
                  tick={{ fontSize: 11, fill: "#57534E" }}
                  axisLine={{ stroke: "#D6D0C4" }}
                  tickLine={false}
                  tickFormatter={(v) => `৳${(v / 1000).toFixed(0)}k`}
                />
                <YAxis
                  type="category"
                  dataKey="roomType"
                  tick={{ fontSize: 12, fill: "#1C1917" }}
                  axisLine={false}
                  tickLine={false}
                  width={82}
                />
                <Tooltip
                  formatter={(value: number) => [formatBdt(value), "Median Rate"]}
                  contentStyle={{
                    borderRadius: "4px",
                    border: "1px solid #D6D0C4",
                    backgroundColor: "#FAF8F5",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="median" fill="#1E3A5F" maxBarSize={22} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 font-mono text-[11px] text-[#78716C]">
            Standard: 580k bookings (35%) · Presidential: 50k bookings (3%)
          </p>
        </figure>
      </section>

      {/* Compact Corpus Breakdown */}
      <section className="grid grid-cols-1 gap-10 border-t border-[#E2DCD2] pt-10 md:grid-cols-3">
        <div>
          <h3 className="font-editorial text-lg font-medium text-[#1C1917]">
            Booking Channels
          </h3>
          <p className="mt-0.5 text-xs text-[#78716C]">
            Booking.com and Direct lead volume
          </p>
          <div className="mt-4 space-y-2.5">
            {BOOKING_CHANNELS.map((c) => {
              const pct = (c.bookings / PROJECT_META.cleanedRows) * 100;
              return (
                <div key={c.channel}>
                  <div className="flex justify-between text-xs">
                    <span className="text-[#292524]">{c.channel}</span>
                    <span className="font-mono tabular-nums text-[#78716C]">
                      {(c.bookings / 1000).toFixed(0)}k ({pct.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 w-full bg-[#ECE7DD]">
                    <div
                      className="h-full bg-[#1E3A5F]"
                      style={{ width: `${Math.min(100, pct * 4.2)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="font-editorial text-lg font-medium text-[#1C1917]">
            Five Properties
          </h3>
          <p className="mt-0.5 text-xs text-[#78716C]">
            Nearly uniform ~330k bookings each
          </p>
          <table className="mt-4 w-full text-xs">
            <tbody className="divide-y divide-[#E7E2D9]">
              {HOTELS.map((h) => (
                <tr key={h.name}>
                  <td className="py-2 text-[#292524]">{h.name}</td>
                  <td className="py-2 text-right font-mono tabular-nums text-[#57534E]">
                    {h.bookings.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="mt-5 font-mono text-[11px] text-[#78716C] uppercase">
            Payment Mix
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
            {PAYMENT_METHODS.map(
              (p) => `${p.method} (${(p.bookings / 1000).toFixed(0)}k)`
            ).join(" · ")}
          </p>
        </div>

        <div>
          <h3 className="font-editorial text-lg font-medium text-[#1C1917]">
            Cleaning Log
          </h3>
          <p className="mt-0.5 text-xs text-[#78716C]">
            Phase I pipeline (1.70M → 1.66M)
          </p>
          <ol className="mt-4 space-y-3 border-l border-[#D6D0C4] pl-4">
            {CLEANING_STEPS.map((item, idx) => (
              <li key={item.step}>
                <p className="text-xs font-medium text-[#1C1917]">
                  <span className="mr-1 font-mono text-[#A8A29E]">
                    0{idx + 1}
                  </span>
                  {item.step}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#78716C]">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}

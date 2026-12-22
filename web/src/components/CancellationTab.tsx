"use client";

import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  BOOKING_CHANNELS,
  HOTELS,
  RQ1_STAT_TESTS,
  RQ2_MODELS,
} from "@/data/hotelData";

export function CancellationTab() {
  const [testFilter, setTestFilter] = useState<"ALL" | "Chi-square" | "Mann-Whitney U">("ALL");

  const filteredTests =
    testFilter === "ALL"
      ? RQ1_STAT_TESTS
      : RQ1_STAT_TESTS.filter((t) => t.test === testFilter);

  return (
    <div className="space-y-12">
      {/* Editorial Lead */}
      <div className="max-w-2xl">
        <p className="font-mono text-[11px] tracking-wider text-[#9F1239] uppercase">
          RQ1 &amp; RQ2 · Null Result Audit
        </p>
        <h2 className="font-editorial mt-1 text-2xl font-medium text-[#1C1917] sm:text-3xl">
          Why cancellations cannot be predicted from this dataset
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
          When our midterm Random Forest scored ROC-AUC 0.4985, we suspected a
          pipeline bug. Testing every feature individually across all 1.66M rows
          proved otherwise: cancellations sit flat at <strong>12.06%</strong>{" "}
          across every channel, property, room tier, and lead-time bucket.
        </p>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-10 border-t border-[#E2DCD2] pt-8 lg:grid-cols-2">
        <figure>
          <figcaption className="mb-3">
            <span className="font-mono text-[11px] text-[#78716C] uppercase">
              Figure 4 · By Channel
            </span>
            <h3 className="font-editorial mt-0.5 text-lg font-medium text-[#1C1917]">
              Cancellation rate across booking channels
            </h3>
            <p className="mt-0.5 text-xs text-[#78716C]">
              Chi-square p = 0.5485 · Cramér&apos;s V = 0.0020
            </p>
          </figcaption>
          <div className="h-60 w-full border border-[#E2DCD2] bg-white p-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={BOOKING_CHANNELS}
                margin={{ top: 10, right: 12, left: -12, bottom: 22 }}
              >
                <CartesianGrid strokeDasharray="2 4" stroke="#E7E2D9" vertical={false} />
                <XAxis
                  dataKey="channel"
                  tick={{ fontSize: 10, fill: "#57534E" }}
                  angle={-25}
                  textAnchor="end"
                  interval={0}
                  axisLine={{ stroke: "#D6D0C4" }}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 18]}
                  tick={{ fontSize: 11, fill: "#57534E" }}
                  tickFormatter={(v) => `${v}%`}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(v: number) => [`${v.toFixed(2)}%`, "Cancelled"]}
                  contentStyle={{
                    borderRadius: "4px",
                    border: "1px solid #D6D0C4",
                    backgroundColor: "#FAF8F5",
                    fontSize: "12px",
                  }}
                />
                <ReferenceLine y={12.06} stroke="#9F1239" strokeDasharray="3 3" />
                <Bar dataKey="cancelRate" fill="#78716C" maxBarSize={26} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </figure>

        <figure>
          <figcaption className="mb-3">
            <span className="font-mono text-[11px] text-[#78716C] uppercase">
              Figure 5 · By Property
            </span>
            <h3 className="font-editorial mt-0.5 text-lg font-medium text-[#1C1917]">
              Cancellation rate across hotel properties
            </h3>
            <p className="mt-0.5 text-xs text-[#78716C]">
              Chi-square p = 0.4046 · Cramér&apos;s V = 0.0018
            </p>
          </figcaption>
          <div className="h-60 w-full border border-[#E2DCD2] bg-white p-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={HOTELS}
                margin={{ top: 10, right: 12, left: -12, bottom: 22 }}
              >
                <CartesianGrid strokeDasharray="2 4" stroke="#E7E2D9" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 10, fill: "#57534E" }}
                  angle={-15}
                  textAnchor="end"
                  interval={0}
                  axisLine={{ stroke: "#D6D0C4" }}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 18]}
                  tick={{ fontSize: 11, fill: "#57534E" }}
                  tickFormatter={(v) => `${v}%`}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(v: number) => [`${v.toFixed(2)}%`, "Cancelled"]}
                  contentStyle={{
                    borderRadius: "4px",
                    border: "1px solid #D6D0C4",
                    backgroundColor: "#FAF8F5",
                    fontSize: "12px",
                  }}
                />
                <ReferenceLine y={12.06} stroke="#9F1239" strokeDasharray="3 3" />
                <Bar dataKey="cancelRate" fill="#1E3A5F" maxBarSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </figure>
      </div>

      {/* RQ2 Table */}
      <section className="border-t border-[#E2DCD2] pt-8">
        <span className="font-mono text-[11px] text-[#78716C] uppercase">
          Table 2 · RQ2 Classification Benchmark
        </span>
        <h3 className="font-editorial mt-0.5 text-xl font-medium text-[#1C1917]">
          5-Fold cross-validation &amp; holdout test set (300k stratified sample)
        </h3>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-y border-[#1C1917] text-left text-xs">
            <thead>
              <tr className="border-b border-[#D6D0C4] font-mono text-[11px] text-[#57534E]">
                <th className="py-2.5 font-medium">Model</th>
                <th className="py-2.5 text-right font-medium">CV ROC-AUC</th>
                <th className="py-2.5 text-right font-medium">Test ROC-AUC</th>
                <th className="py-2.5 text-right font-medium">Test PR-AUC</th>
                <th className="py-2.5 text-right font-medium">Test F1</th>
                <th className="py-2.5 pl-6 font-medium">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E2D9]">
              {RQ2_MODELS.map((m) => (
                <tr key={m.model}>
                  <td className="py-3 font-medium text-[#1C1917]">{m.model}</td>
                  <td className="py-3 text-right font-mono tabular-nums text-[#57534E]">
                    {m.cvRocAuc.toFixed(3)} ± {m.cvRocSd.toFixed(3)}
                  </td>
                  <td className="py-3 text-right font-mono tabular-nums font-medium text-[#1C1917]">
                    {m.testRocAuc.toFixed(3)}
                  </td>
                  <td className="py-3 text-right font-mono tabular-nums text-[#57534E]">
                    {m.testPrAuc.toFixed(3)}
                  </td>
                  <td className="py-3 text-right font-mono tabular-nums text-[#57534E]">
                    {m.testF1.toFixed(3)}
                  </td>
                  <td className="py-3 pl-6 text-[#57534E]">{m.verdict}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* RQ1 Full Table */}
      <section className="border-t border-[#E2DCD2] pt-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-[11px] text-[#78716C] uppercase">
              Table 3 · RQ1 Hypothesis Tests
            </span>
            <h3 className="font-editorial mt-0.5 text-xl font-medium text-[#1C1917]">
              All 15 features tested on N = 1,658,644 rows
            </h3>
            <p className="mt-0.5 text-xs text-[#78716C]">
              Bonferroni threshold for 15 simultaneous tests: α = 0.05 / 15 = 0.0033
            </p>
          </div>
          <div className="flex gap-2">
            {(["ALL", "Chi-square", "Mann-Whitney U"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setTestFilter(f)}
                className={`cursor-pointer border px-3 py-1 text-xs transition ${
                  testFilter === f
                    ? "border-[#1C1917] bg-[#1C1917] text-[#FAF8F5]"
                    : "border-[#D6D0C4] bg-white text-[#57534E] hover:border-[#1C1917]"
                }`}
              >
                {f === "ALL" ? "All (15)" : f}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-y border-[#1C1917] text-left text-xs">
            <thead>
              <tr className="border-b border-[#D6D0C4] font-mono text-[11px] text-[#57534E]">
                <th className="py-2.5 font-medium">Feature</th>
                <th className="py-2.5 font-medium">Test</th>
                <th className="py-2.5 text-right font-medium">p-value</th>
                <th className="py-2.5 pl-6 font-medium">Effect Size / Medians</th>
                <th className="py-2.5 font-medium">Conclusion</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E2D9]">
              {filteredTests.map((row) => (
                <tr key={row.feature} className="hover:bg-[#F4F0E8]/60">
                  <td className="py-2.5 font-mono text-[11px] font-medium text-[#1C1917]">
                    {row.feature}
                  </td>
                  <td className="py-2.5 text-[#57534E]">{row.test}</td>
                  <td className="py-2.5 text-right font-mono tabular-nums text-[#1C1917]">
                    {row.pValue.toFixed(4)}
                  </td>
                  <td className="py-2.5 pl-6 text-[#57534E]">{row.effectSize}</td>
                  <td className="py-2.5 text-[#57534E]">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

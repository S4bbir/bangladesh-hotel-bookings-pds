"use client";

import { useState } from "react";
import { PROJECT_META } from "@/data/hotelData";
import { OverviewTab } from "./OverviewTab";
import { PredictorTab } from "./PredictorTab";
import { CancellationTab } from "./CancellationTab";
import { MethodologyTab } from "./MethodologyTab";

type TabKey = "overview" | "predictor" | "cancellation" | "methodology";

const TABS: Array<{ key: TabKey; num: string; label: string }> = [
  { key: "overview", num: "01", label: "Findings & EDA" },
  { key: "predictor", num: "02", label: "Rate Estimator" },
  { key: "cancellation", num: "03", label: "Cancellation Audit" },
  { key: "methodology", num: "04", label: "Methods & Notes" },
];

export function DashboardClient() {
  const [activeTab, setActiveTab] = useState<TabKey>("overview");

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1917]">
      {/* Masthead */}
      <header className="border-b border-[#E2DCD2] bg-[#FAF8F5]">
        <div className="mx-auto max-w-5xl px-5 pt-8 pb-6 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#78716C]">
            <span className="font-mono tracking-wide uppercase">
              Programming for Data Science · Section A · Final Report
            </span>
            <span className="font-mono">
              IDs: {PROJECT_META.teamIds.join(" / ")}
            </span>
          </div>

          <h1 className="font-editorial mt-4 text-3xl leading-[1.15] font-medium tracking-tight text-[#1C1917] sm:text-5xl">
            Pricing, Seasonality &amp; the Limits of Cancellation Prediction in
            Bangladesh Hotel Bookings
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#57534E] sm:text-base">
            An interactive companion to our 1.66-million-row study of five
            properties across Dhaka, Chattogram, Cox&apos;s Bazar, Sylhet, and
            Khulna.
          </p>
        </div>

        {/* Minimal editorial navigation bar */}
        <div className="sticky top-0 z-30 border-t border-[#E2DCD2] bg-[#FAF8F5]/95 backdrop-blur-sm">
          <nav
            aria-label="Report sections"
            className="mx-auto flex max-w-5xl gap-6 overflow-x-auto px-5 sm:px-8"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`group relative shrink-0 cursor-pointer py-3.5 text-sm transition ${
                    active
                      ? "font-medium text-[#1C1917]"
                      : "text-[#78716C] hover:text-[#1C1917]"
                  }`}
                >
                  <span className="mr-1.5 font-mono text-[11px] text-[#A8A29E]">
                    {tab.num}
                  </span>
                  {tab.label}
                  {active && (
                    <span className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#C2410C]" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
        {activeTab === "overview" && (
          <OverviewTab onGoPredict={() => setActiveTab("predictor")} />
        )}
        {activeTab === "predictor" && <PredictorTab />}
        {activeTab === "cancellation" && <CancellationTab />}
        {activeTab === "methodology" && <MethodologyTab />}
      </main>

      {/* Colophon Footer */}
      <footer className="mt-16 border-t border-[#E2DCD2] bg-[#F4F0E8]/60">
        <div className="mx-auto flex max-w-5xl flex-col justify-between gap-2 px-5 py-6 text-xs text-[#78716C] sm:flex-row sm:px-8">
          <p>
            Data source: Report-1 &amp; Report-2 cleaned corpus (1,658,644 rows
            retained from 1,700,000 raw records).
          </p>
          <p className="font-mono text-[11px]">
            Python 3.14 · scikit-learn · Next.js
          </p>
        </div>
      </footer>
    </div>
  );
}

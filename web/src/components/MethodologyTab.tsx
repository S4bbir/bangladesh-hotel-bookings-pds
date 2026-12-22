"use client";

export function MethodologyTab() {
  return (
    <div className="max-w-3xl space-y-12">
      <section>
        <p className="font-mono text-[11px] tracking-wider text-[#C2410C] uppercase">
          Discussion &amp; Implications
        </p>
        <h2 className="font-editorial mt-1 text-2xl font-medium text-[#1C1917] sm:text-3xl">
          What the hotel group should take away from this study
        </h2>
        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#44403C]">
          <p>
            <strong className="text-[#1C1917]">1. Forecast revenue from room mix and calendar.</strong>{" "}
            Because nightly pricing follows a tight multiplicative rule (base
            room tier × 1.25 in November through February), revenue forecasting
            does not require complex black-box pricing engines—expected room
            occupancy by tier and month already explains 97.6% of variance.
          </p>
          <p>
            <strong className="text-[#1C1917]">2. Collect behavioral data before investing in cancellation ML.</strong>{" "}
            With the current PMS export, no classifier can beat a dummy
            baseline. To predict no-shows or cancellations in production, the
            hotel needs repeat-guest history, prior cancellation counts, deposit
            or refund policy flags, and pre-arrival modification logs.
          </p>
          <p>
            <strong className="text-[#1C1917]">3. Revisit OTA commission spend.</strong>{" "}
            Booking.com, Agoda, Direct, and Walk-in bookings all show identical
            average rates and identical ~12.06% cancellation rates, making
            direct-booking incentives a straightforward margin lever.
          </p>
        </div>
      </section>

      <section className="border-t border-[#E2DCD2] pt-8">
        <p className="font-mono text-[11px] tracking-wider text-[#78716C] uppercase">
          Limitations &amp; Data Provenance
        </p>
        <h3 className="font-editorial mt-1 text-xl font-medium text-[#1C1917]">
          Evidence that the underlying dataset is synthetic
        </h3>
        <div className="mt-4 space-y-3 border-l-2 border-[#C2410C] pl-4 text-sm leading-relaxed text-[#44403C]">
          <p>
            Several statistical fingerprints suggest these 1.7 million rows were
            programmatically generated rather than exported from a live hotel
            system: every major Bangladesh city appears almost exactly 116,000
            times, review ratings share the same 3.94 mean across every room
            tier, the winter surge is an exact ×1.25 multiplier, and
            cancellations are completely independent of all other variables.
          </p>
          <p>
            We kept our cleaning decisions explicit—median filling for age and
            guest count, rule-based reconstruction of missing totals, and
            300,000-row stratified samples for modeling (with CV standard
            deviations ≤ 0.004 confirming sample stability).
          </p>
        </div>
      </section>

      <section className="border-t border-[#E2DCD2] pt-8">
        <p className="font-mono text-[11px] tracking-wider text-[#78716C] uppercase">
          Reproducibility &amp; Next Steps
        </p>
        <div className="mt-4 grid grid-cols-1 gap-8 sm:grid-cols-2">
          <div>
            <h4 className="font-editorial text-lg font-medium text-[#1C1917]">
              Notebook Environment
            </h4>
            <dl className="mt-3 divide-y divide-[#E7E2D9] border-y border-[#E2DCD2] text-xs">
              {[
                ["Python", "3.14.8"],
                ["pandas / NumPy", "2.3.3 / 2.5.5"],
                ["scikit-learn", "1.10.0"],
                ["SciPy", "1.18.1"],
                ["Validation", "5-fold CV + 20% test split"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between py-2">
                  <dt className="text-[#78716C]">{k}</dt>
                  <dd className="font-mono text-[#1C1917]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h4 className="font-editorial text-lg font-medium text-[#1C1917]">
              Future Work
            </h4>
            <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#44403C]">
              <li>
                • Fit a <code className="font-mono">log(rate)</code> linear
                model with <code className="font-mono">room_type × month</code>{" "}
                interactions to match Random Forest accuracy with closed-form
                coefficients.
              </li>
              <li>
                • Replace random holdout splits with a chronological
                train/test split by check-in year.
              </li>
              <li>
                • Join guest-level history and deposit policy tables to revisit
                RQ2 on real operational signals.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

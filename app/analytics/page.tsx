"use client";

import Navigation from "@/components/Navigation";
import { usePlanState, usePricingModalState } from "@/components/AppStateProvider";

export default function AnalyticsPage() {
  const { isFree } = usePlanState();
  const { openPricing } = usePricingModalState();

  return (
    <div className="page-fade-in min-h-screen bg-[#050505] text-zinc-100">
      <Navigation />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="mb-6 flex flex-col items-start justify-between gap-4 sm:mb-8 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl flex items-center gap-2">
              {isFree && <span className="text-lg">🔒</span>}
              <span>Analytics</span>
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Track how your funnels perform over time.
            </p>
          </div>

          {isFree && (
            <button
              type="button"
              onClick={openPricing}
              className="inline-flex items-center justify-center rounded-full bg-[#4c6fff] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3f58d6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#4c6fff] focus-visible:ring-offset-[#050505]"
            >
              Upgrade Now
            </button>
          )}
        </section>

        <section className="relative rounded-2xl border border-[#2a2a2a] bg-[#111111] p-5 sm:p-6">
          <div className={isFree ? "pointer-events-none blur-sm" : ""}>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-500">
                  Overview
                </p>
                <p className="mt-1 text-sm text-zinc-300">
                  Views, clicks, and conversions across your funnels.
                </p>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-zinc-400">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
                <span>Visits</span>
                <span className="inline-block h-2 w-2 rounded-full bg-sky-400" />
                <span>Conversions</span>
              </div>
            </div>

            {/* Placeholder charts */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="col-span-2 rounded-xl bg-[#181818] p-4">
                <div className="mb-3 flex items-center justify-between text-xs text-zinc-400">
                  <span>Last 7 days</span>
                  <span>Funnel views</span>
                </div>
                <div className="flex h-36 items-end gap-1.5">
                  {[20, 40, 65, 50, 80, 55, 70].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-full bg-gradient-to-t from-[#1d4ed8] to-[#38bdf8]"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-3 rounded-xl bg-[#181818] p-4 text-xs text-zinc-300">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500">
                  Top pages
                </p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span>Course Launch Funnel</span>
                    <span className="text-zinc-400">842 visits</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Coaching Call Booking</span>
                    <span className="text-zinc-400">324 visits</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Free Guide Download</span>
                    <span className="text-zinc-400">156 visits</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {isFree && (
            <div className="pointer-events-auto absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl bg-black/60 text-center">
              <div className="text-3xl">🔒</div>
              <div>
                <p className="text-sm font-semibold text-zinc-50">
                  Analytics available on Pro plan
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  Upgrade to see detailed performance for every funnel.
                </p>
              </div>
              <button
                type="button"
                onClick={openPricing}
                className="inline-flex items-center justify-center rounded-full bg-[#4c6fff] px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#3f58d6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#4c6fff] focus-visible:ring-offset-transparent"
              >
                Upgrade Now
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

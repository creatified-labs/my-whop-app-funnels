"use client";

import React from "react";
import { toast } from "sonner";
import { usePlanState } from "@/components/AppStateProvider";

type PricingModalProps = {
  open: boolean;
  onClose: () => void;
};

const tiers = [
  {
    id: "free",
    name: "Free",
    price: "£0",
    sub: "Get started with the basics",
    popular: false,
    cta: "Current",
    highlight: false,
    features: [
      { label: "1 page", enabled: true },
      { label: "1 video", enabled: true },
      { label: "2 images", enabled: true },
      { label: "1 button", enabled: true },
      { label: "Analytics", enabled: false },
      { label: "Custom domains", enabled: false },
      { label: "Priority support", enabled: false },
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: "£19.99/mo",
    sub: "Scale your funnels with advanced features",
    popular: true,
    cta: "Upgrade",
    highlight: true,
    features: [
      { label: "Unlimited pages", enabled: true },
      { label: "Unlimited videos", enabled: true },
      { label: "Unlimited images", enabled: true },
      { label: "Unlimited buttons", enabled: true },
      { label: "Analytics", enabled: true },
      { label: "Custom domains", enabled: true },
      { label: "Priority support", enabled: true },
    ],
  },
  {
    id: "lifetime",
    name: "Lifetime",
    price: "£99 one-time",
    sub: "Best value for power users",
    popular: false,
    cta: "Get Lifetime",
    highlight: false,
    features: [
      { label: "Everything in Pro", enabled: true },
      { label: "Lifetime access", enabled: true },
      { label: "VIP Discord", enabled: true },
    ],
  },
] as const;

export default function PricingModal({ open, onClose }: PricingModalProps) {
  const { setPlan } = usePlanState();

  const handleSelect = (tierId: (typeof tiers)[number]["id"]) => {
    if (tierId === "free") return;

    const nextPlan = tierId === "pro" ? "pro" : "lifetime";
    setPlan(nextPlan);
    toast.success("Plan updated", {
      description:
        nextPlan === "pro"
          ? "You’re now on the Pro plan. Analytics and advanced features are unlocked."
          : "You’re now on the Lifetime plan. Enjoy lifetime access to FunnelFlow.",
    });
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 px-4 py-6">
      <div
        className="absolute inset-0"
        aria-hidden="true"
        onClick={onClose}
      />

      <div className="modal-fade-in relative z-10 w-full max-w-5xl rounded-2xl border border-[#2a2a2a] bg-[#1a1a1a] p-6 shadow-2xl sm:p-7">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#2a2a2a] bg-[#111111] text-xs text-zinc-400 hover:border-zinc-500 hover:text-zinc-100"
          aria-label="Close pricing modal"
        >
          ×
        </button>

        <div className="mb-6 text-center sm:mb-8">
          <h2 className="text-lg font-semibold tracking-tight text-zinc-50 sm:text-xl">
            Choose Your Plan
          </h2>
          <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
            Unlock more funnels, analytics, and premium features as you grow.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {tiers.map((tier) => (
            <article
              key={tier.id}
              className={`relative flex h-full flex-col justify-between rounded-2xl border bg-[#111111] p-4 text-left transition-colors sm:p-5 ${
                tier.highlight
                  ? "border-[#4c6fff] shadow-[0_0_0_1px_rgba(76,111,255,0.35)]"
                  : "border-[#2a2a2a] hover:border-[#4c6fff]"
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-4 inline-flex items-center rounded-full border border-[#4c6fff]/40 bg-[#1b2348] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#aab7ff]">
                  Popular
                </div>
              )}

              <div className="space-y-3">
                <div>
                  <h3 className="text-sm font-semibold text-zinc-50">
                    {tier.name.toUpperCase()}
                  </h3>
                  <p className="mt-1 text-lg font-semibold text-zinc-50">
                    {tier.price}
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">{tier.sub}</p>
                </div>

                <ul className="mt-3 space-y-1.5 text-xs">
                  {tier.features.map((feature) => (
                    <li
                      key={feature.label}
                      className="flex items-start gap-2 text-zinc-300"
                    >
                      <span
                        className={`mt-[2px] inline-flex h-4 w-4 items-center justify-center rounded-full text-[10px] ${
                          feature.enabled
                            ? "bg-emerald-500/20 text-emerald-300"
                            : "bg-zinc-700 text-zinc-400"
                        }`}
                      >
                        {feature.enabled ? "✓" : "✗"}
                      </span>
                      <span
                        className={
                          feature.enabled
                            ? "text-zinc-200"
                            : "text-zinc-500 line-through"
                        }
                      >
                        {feature.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 flex items-end justify-between gap-3">
                <button
                  type="button"
                  onClick={() => handleSelect(tier.id)}
                  className={`inline-flex flex-1 items-center justify-center rounded-full px-4 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4c6fff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a1a1a] ${
                    tier.id === "free"
                      ? "border border-[#2a2a2a] bg-[#181818] text-zinc-400 cursor-default"
                      : "bg-[#4c6fff] text-white shadow-sm hover:bg-[#3f58d6]"
                  }`}
                  disabled={tier.id === "free"}
                >
                  {tier.cta}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

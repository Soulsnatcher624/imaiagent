"use client";

import { useState, useMemo } from "react";
import Script from "next/script";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { FiCheck, FiArrowRight, FiMessageCircle } from "react-icons/fi";
import toast from "react-hot-toast";

// ---------- CONFIG ----------

// 17% discount for annual
const ANNUAL_DISCOUNT = 0.17;

type BillingCycle = "monthly" | "annual";

type Plan = {
  id: "starter" | "growth" | "agency";
  name: string;
  tagline: string;
  priceMonthly: number; // base monthly in $
  highlight?: boolean;
  badge?: string;
  ctaNote?: string;
  features: string[];
};

const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "For solo builders & small teams testing their first agents.",
    priceMonthly: 29,
    badge: "Best for individuals",
    features: [
      "1 custom AI agent (content or support)",
      "Up to 2 integration channels (e.g. Instagram, WhatsApp, Email)",
      "Basic analytics & conversation review",
      "Email support",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "For teams that want agents in production, not just experiments.",
    priceMonthly: 199,
    highlight: true,
    badge: "Most popular",
    ctaNote: "Includes strategy & playbook setup",
    features: [
      "Up to 3 custom AI agents (content, support, or internal ops)",
      "Up to 5 channels (Instagram, WhatsApp, Email, Web chat, more)",
      "CRM / calendar / form tool integrations",
      "Monthly optimisation review with our team",
      "Priority support (WhatsApp + email)",
    ],
  },
  {
    id: "agency",
    name: "Agency",
    tagline: "For agencies and brands that want a real automation partner.",
    priceMonthly: 369, // ✅ as you requested
    badge: "For agencies",
    features: [
      "Up to 6 custom AI agents across brands",
      "White-label ready structure for your clients",
      "Higher message volumes & workload limits",
      "Shared playbooks + internal knowledge base setup",
      "Quarterly roadmap + architecture sessions",
      "Slack / WhatsApp priority lane",
    ],
  },
];

// --------- HELPERS ----------

function formatPrice(value: number) {
  return `$${value.toFixed(2)}`;
}

function computeDisplayedPrice(plan: Plan, billing: BillingCycle) {
  const monthly = plan.priceMonthly;

  if (billing === "monthly") {
    return {
      perMonth: monthly,
      billedLabel: `Billed monthly`,
    };
  }

  const discountedMonthly = monthly * (1 - ANNUAL_DISCOUNT);
  const yearlyTotal = discountedMonthly * 12;

  return {
    perMonth: discountedMonthly,
    billedLabel: `Billed yearly (${formatPrice(yearlyTotal)} total)`,
  };
}

// human-readable label from slug
function prettyAgentName(slug: string) {
  // remove "-automation-agent" suffix if present
  const cleaned = slug.replace(/-automation-agent$/i, "");
  return cleaned
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

// --------- MAIN PAGE ----------

export default function PricingPage() {
  const searchParams = useSearchParams();

  // support both ?agent=... and ?agentSlug=...
  const agentSlug =
    searchParams.get("agent") || searchParams.get("agentSlug") || null;
  const selectedAgentName = agentSlug ? prettyAgentName(agentSlug) : null;

  const [billing, setBilling] = useState<BillingCycle>("monthly");
  const [activeSegment, setActiveSegment] = useState<
    "content" | "support" | "ops"
  >("content");
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const isAnnual = billing === "annual";

  async function handleCheckout(plan: Plan) {
    try {
      setLoadingPlan(plan.id);

      // Create order on our API
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planId: plan.id,
          billingCycle: billing,
          agentSlug, // link which agent user came from (can be null)
        }),
      });

      if (!res.ok) {
        console.error("Checkout error:", await res.text());
        toast.error("Could not start checkout. Please try again.");
        setLoadingPlan(null);
        return;
      }

      const data = await res.json();

      // @ts-ignore - Razorpay is injected by the script tag below
      const Razorpay = window.Razorpay;
      if (!Razorpay) {
        toast.error("Payment system not loaded. Please refresh and try again.");
        setLoadingPlan(null);
        return;
      }

      const monthlyPrice = computeDisplayedPrice(plan, billing).perMonth;
      const amountPerPeriod =
        billing === "annual" ? monthlyPrice * 12 : monthlyPrice;

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: Math.round(amountPerPeriod * 100), // smallest unit
        currency: "INR", // UI shows $, gateway charges in INR (map on backend)
        name: "IamAIgent",
        description: `${plan.name} plan (${
          billing === "annual" ? "Annual" : "Monthly"
        })`,
        order_id: data.orderId,
        theme: { color: "#4f46e5" },
      };

      const rzp = new Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
      toast.error("Unexpected error. Please try again.");
    } finally {
      setLoadingPlan(null);
    }
  }

  const segmentDescription = useMemo(() => {
    if (activeSegment === "content") {
      return "Pricing for content & distribution agents that handle blogs, clips, and social posts.";
    }
    if (activeSegment === "support") {
      return "Pricing for customer support, WhatsApp, and DM agents that talk to your users.";
    }
    return "Pricing for internal operations agents that support your team and workflows.";
  }, [activeSegment]);

  return (
    <>
      {/* Razorpay script */}
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />

      <main className="min-h-screen bg-gray-50 text-gray-900">
        {/* HERO / INTRO */}
        <section className="border-b border-gray-200/70 bg-gradient-to-b from-indigo-50 via-white to-white">
          <div className="max-w-6xl mx-auto px-6 py-12 md:py-16">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-indigo-500 mb-3">
                  Pricing
                </p>
                <h1 className="text-3xl md:text-4xl font-bold mb-3">
                  Simple pricing for{" "}
                  <span className="text-indigo-600">
                    production-ready agents.
                  </span>
                </h1>
                <p className="text-sm md:text-base text-gray-600">
                  No credits, no confusing dashboards. You pick a plan, we
                  design, build, and maintain your agents so they keep shipping
                  work for you.
                </p>

                {selectedAgentName && (
                  <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-indigo-50 text-indigo-700 px-3 py-1 text-xs font-medium">
                    <span className="h-2 w-2 rounded-full bg-indigo-500" />
                    Selected agent: {selectedAgentName}
                  </div>
                )}
              </div>

              {/* Billing toggle */}
              <div className="w-full md:w-auto">
                <div className="inline-flex flex-col items-end gap-2">
                  <div className="inline-flex items-center gap-2 text-xs font-medium">
                    <span
                      className={
                        billing === "monthly" ? "text-gray-900" : "text-gray-500"
                      }
                    >
                      Monthly
                    </span>

                    {/* modern smooth toggle */}
                    <button
                      type="button"
                      className="relative inline-flex items-center h-9 w-[140px] rounded-full bg-gray-100 px-1 transition-colors"
                      onClick={() =>
                        setBilling((prev) =>
                          prev === "monthly" ? "annual" : "monthly"
                        )
                      }
                    >
                      {/* thumb */}
                      <span
                        className={`absolute h-7 w-[68px] rounded-full bg-indigo-600 shadow-sm transition-transform ${
                          billing === "annual"
                            ? "translate-x-[70px]"
                            : "translate-x-0"
                        }`}
                      />
                      <span
                        className={`relative z-10 flex-1 text-center text-[11px] font-semibold ${
                          billing === "monthly"
                            ? "text-white"
                            : "text-gray-500"
                        }`}
                      >
                        Monthly
                      </span>
                      <span
                        className={`relative z-10 flex-1 text-center text-[11px] font-semibold ${
                          billing === "annual"
                            ? "text-white"
                            : "text-gray-500"
                        }`}
                      >
                        Annual
                      </span>
                    </button>

                    <span className="inline-flex items-center text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                      Save 17% on annual
                    </span>
                  </div>
                  {isAnnual && (
                    <p className="text-[11px] text-gray-500">
                      Annual price is automatically calculated with a 17%
                      discount.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SEGMENTS / TABS */}
        <section className="border-b border-gray-200 bg-white">
          <div className="max-w-6xl mx-auto px-6 py-6 md:py-8">
            <div className="flex flex-wrap gap-3 mb-3">
              {[
                { id: "content", label: "Content & distribution" },
                { id: "support", label: "Customer support & DMs" },
                { id: "ops", label: "Internal ops & assistants" },
              ].map((seg) => {
                const active = activeSegment === seg.id;
                return (
                  <button
                    key={seg.id}
                    type="button"
                    onClick={() => setActiveSegment(seg.id as any)}
                    className={`px-4 py-1.5 rounded-full text-xs md:text-sm border transition ${
                      active
                        ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                        : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                    }`}
                  >
                    {seg.label}
                  </button>
                );
              })}
            </div>
            <p className="text-xs md:text-sm text-gray-600 max-w-2xl">
              {segmentDescription}
            </p>
          </div>
        </section>

        {/* PRICING GRID */}
        <section className="bg-gray-50">
          <div className="max-w-6xl mx-auto px-6 py-10 md:py-14">
            <div className="grid gap-6 md:grid-cols-3">
              {PLANS.map((plan) => {
                const { perMonth, billedLabel } = computeDisplayedPrice(
                  plan,
                  billing
                );
                const isHighlight = !!plan.highlight;

                return (
                  <motion.div
                    key={plan.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className={`relative rounded-2xl border p-6 flex flex-col bg-white ${
                      isHighlight
                        ? "border-indigo-500 shadow-xl shadow-indigo-100"
                        : "border-gray-200 shadow-sm"
                    }`}
                  >
                    {plan.badge && (
                      <span
                        className={`inline-flex items-center px-3 py-0.5 rounded-full text-[11px] font-semibold mb-3 ${
                          isHighlight
                            ? "bg-indigo-50 text-indigo-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {plan.badge}
                      </span>
                    )}

                    <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-1">
                      {plan.name}
                    </h2>
                    <p className="text-xs md:text-sm text-gray-500 mb-4">
                      {plan.tagline}
                    </p>

                    <div className="mb-4">
                      <div className="flex items-end gap-1">
                        <span className="text-3xl md:text-4xl font-semibold text-gray-900">
                          {formatPrice(perMonth)}
                        </span>
                        <span className="text-sm text-gray-500 mb-1">
                          /month
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-500 mt-1">
                        {billedLabel}
                      </p>
                    </div>

                    {/* CTA BUTTONS */}
                    <div className="space-y-2 mb-5">
                      <button
                        type="button"
                        onClick={() => handleCheckout(plan)}
                        disabled={loadingPlan === plan.id}
                        className={`w-full inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                          isHighlight
                            ? "bg-indigo-600 text-white hover:bg-indigo-700"
                            : "bg-gray-900 text-white hover:bg-black"
                        } disabled:opacity-60`}
                      >
                        {loadingPlan === plan.id
                          ? "Processing..."
                          : "Buy now with Razorpay"}
                        <FiArrowRight className="ml-2 h-4 w-4" />
                      </button>

                      <a
                        href="https://wa.me/918707564301?text=Hi%20IamAIgent%20team%2C%20I%27d%20like%20to%20talk%20about%20your%20pricing."
                        target="_blank"
                        rel="noreferrer"
                        className="w-full inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium border border-gray-300 bg-white hover:bg-gray-50 transition"
                      >
                        <FiMessageCircle className="mr-2 h-4 w-4" />
                        Contact sales (WhatsApp)
                      </a>

                      {plan.ctaNote && (
                        <p className="text-[11px] text-gray-500">
                          {plan.ctaNote}
                        </p>
                      )}
                    </div>

                    {/* FEATURE LIST INSIDE CARD */}
                    <ul className="space-y-2 text-xs md:text-sm text-gray-700">
                      {plan.features.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <FiCheck className="mt-[2px] h-4 w-4 text-emerald-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* GLOBAL FEATURES SECTION BELOW PRICING */}
        <section className="border-t border-gray-200 bg-white">
          <div className="max-w-6xl mx-auto px-6 py-10 md:py-14">
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">
              Every plan includes
            </h2>
            <p className="text-sm md:text-base text-gray-600 mb-6 max-w-2xl">
              No matter which plan you choose, we treat your agents as part of
              your stack — not a side project.
            </p>

            <ol className="space-y-4 text-sm md:text-base text-gray-700 list-decimal pl-5">
              <li>
                <span className="font-semibold">
                  Discovery & architecture.
                </span>{" "}
                We map your workflows, tools, and guardrails before writing a
                single prompt.
              </li>
              <li>
                <span className="font-semibold">
                  Agent design & integration.
                </span>{" "}
                We connect to your CRMs, forms, inboxes, and channels so agents
                act on real data.
              </li>
              <li>
                <span className="font-semibold">
                  Safe launch environment.
                </span>{" "}
                You get a testing phase with real conversations before anything
                goes fully public.
              </li>
              <li>
                <span className="font-semibold">
                  Monitoring & optimisation.
                </span>{" "}
                We review transcripts, add rules, and keep things stable as your
                usage grows.
              </li>
              <li>
                <span className="font-semibold">Human-friendly handoff.</span>{" "}
                Agents are designed to hand off gracefully to your team for edge
                cases or sensitive scenarios.
              </li>
            </ol>
          </div>
        </section>
      </main>
    </>
  );
}

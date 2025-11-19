// app/request-custom-agent/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  FiArrowRight,
  FiMail,
  FiUser,
  FiBriefcase,
  FiCheckCircle,
} from "react-icons/fi";

const agentTypes = [
  "Customer support agent",
  "Lead qualification / sales agent",
  "Content & publishing agent",
  "Operations / internal assistant",
  "Custom – not listed here",
];

const timelines = [
  "ASAP (this month)",
  "Next 1–3 months",
  "3–6 months",
  "Just exploring",
];

const monthlyVolumes = [
  "Under 500 conversations / month",
  "500 – 5,000 conversations / month",
  "5,000 – 50,000 conversations / month",
  "50,000+ conversations / month",
];

const budgets = [
  "Under $500 / month",
  "$500 – $2,000 / month",
  "$2,000 – $5,000 / month",
  "$5,000+ / month",
];

export default function RequestCustomAgentPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/request-custom-agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error("Failed to submit request");
      }

      setSuccess(true);
      form.reset();

      // small delay so user sees the success state, then redirect home
      setTimeout(() => {
        router.push("/?request=sent");
      }, 1200);
    } catch (err) {
      console.error(err);
      setError(
        "Something went wrong while sending your request. Please try again in a moment."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      <section className="border-b border-gray-200/70 dark:border-gray-800 bg-gradient-to-b from-indigo-600 via-indigo-700 to-gray-900 text-white">
        <div className="max-w-5xl mx-auto px-6 py-12 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-indigo-100 mb-3">
            Request custom agent
          </p>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Get your custom{" "}
            <span className="text-yellow-300">AI agent</span> built for your
            workflows.
          </h1>
          <p className="text-sm md:text-base text-indigo-100 max-w-2xl">
            Tell us about your use-case, channels, and tools. We’ll review your
            answers and send a tailored plan within 24–48 hours.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-10 md:py-14">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] items-start">
          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 shadow-sm p-6 md:p-7 space-y-5"
          >
            <h2 className="text-lg md:text-xl font-semibold mb-1">
              Agent request form
            </h2>
            <p className="text-xs md:text-sm text-gray-600 dark:text-gray-300 mb-4">
              Share as much detail as you can. The more context we have, the
              better our proposal and architecture will be.
            </p>

            {/* contact info */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-gray-700 dark:text-gray-200">
                  Full name *
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-gray-400">
                    <FiUser className="h-4 w-4" />
                  </span>
                  <input
                    name="fullName"
                    required
                    className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 pl-9 pr-3 py-2 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="Your name"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-gray-700 dark:text-gray-200">
                  Work email *
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-gray-400">
                    <FiMail className="h-4 w-4" />
                  </span>
                  <input
                    name="email"
                    type="email"
                    required
                    className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 pl-9 pr-3 py-2 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="you@company.com"
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-gray-700 dark:text-gray-200">
                  Company name
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-gray-400">
                    <FiBriefcase className="h-4 w-4" />
                  </span>
                  <input
                    name="company"
                    className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 pl-9 pr-3 py-2 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="Company / project name"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-gray-700 dark:text-gray-200">
                  Website or main channel
                </label>
                <input
                  name="website"
                  className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="https:// or @handle"
                />
              </div>
            </div>

            {/* selects */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-gray-700 dark:text-gray-200">
                  What kind of agent do you need? *
                </label>
                <select
                  name="agentType"
                  required
                  className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="">Select an option</option>
                  {agentTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-gray-700 dark:text-gray-200">
                  When do you want this live? *
                </label>
                <select
                  name="timeline"
                  required
                  className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="">Select timeline</option>
                  {timelines.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-gray-700 dark:text-gray-200">
                  Estimated monthly volume
                </label>
                <select
                  name="monthlyVolume"
                  className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="">Select volume</option>
                  {monthlyVolumes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-gray-700 dark:text-gray-200">
                  Budget range (USD)
                </label>
                <select
                  name="budget"
                  className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="">Select budget range</option>
                  {budgets.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* textareas */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-700 dark:text-gray-200">
                What does the agent need to do? *
              </label>
              <textarea
                name="projectDescription"
                required
                rows={4}
                className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="Describe your workflows, channels, goals, and what success looks like."
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-700 dark:text-gray-200">
                What tools do you use today?
              </label>
              <textarea
                name="currentTools"
                rows={3}
                className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="CRMs, helpdesks, calendars, payment platforms, no-code tools, etc."
              />
            </div>

            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                name="consent"
                required
                className="mt-[3px] h-4 w-4 rounded border-gray-300 dark:border-gray-600"
              />
              <p className="text-[11px] md:text-xs text-gray-600 dark:text-gray-300">
                I agree to be contacted by IamAIgent about this request and
                understand my data will be used to respond to my enquiry. We
                don&apos;t sell or share your info.
              </p>
            </div>

            {error && (
              <p className="text-xs text-red-500 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            {success && (
              <div className="flex items-center gap-2 text-xs text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-lg px-3 py-2">
                <FiCheckCircle className="h-4 w-4" />
                <span>Your message has been sent. Redirecting…</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center rounded-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs md:text-sm font-semibold px-4 py-2.5 mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Sending…" : "Submit request"}
              {!isSubmitting && (
                <FiArrowRight className="ml-2 h-4 w-4 inline-block" />
              )}
            </button>
          </form>

          {/* SIDEBAR */}
          <aside className="space-y-5">
            <div className="rounded-2xl bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 p-5 shadow-sm">
              <h3 className="text-sm font-semibold mb-2">Our process</h3>
              <ol className="space-y-2 text-xs md:text-sm text-gray-700 dark:text-gray-300">
                <li>
                  <span className="font-semibold">1. Requirements call.</span>{" "}
                  We walk through your workflows, tools, and edge-cases.
                </li>
                <li>
                  <span className="font-semibold">2. Agent design.</span> We
                  propose architecture, channels, and guardrails.
                </li>
                <li>
                  <span className="font-semibold">3. Build & test.</span> We run
                  the agent against real scenarios before going live.
                </li>
                <li>
                  <span className="font-semibold">4. Launch & iterate.</span>{" "}
                  Continuous improvements based on real usage.
                </li>
              </ol>
            </div>

            <div className="rounded-2xl bg-indigo-600 text-white p-5 shadow-md">
              <h3 className="text-sm font-semibold mb-1">
                Need to discuss first?
              </h3>
              <p className="text-xs md:text-sm text-indigo-100 mb-3">
                Not sure what&apos;s possible yet? Share a quick brief in the
                form and we’ll suggest 1–2 starting ideas for your use-case.
              </p>
              <p className="text-[11px] text-indigo-100/90">
                Typical response time: under 24 hours on business days.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

// app/what-we-offer/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import {
  FiZap,
  FiUsers,
  FiClock,
  FiShield,
  FiMessageCircle,
  FiTrendingUp,
  FiTool,
  FiLayers,
  FiArrowRight,
} from "react-icons/fi";

export const metadata: Metadata = {
  title: "What We Offer | IamAIgent",
  description:
    "Done-for-you AI agents for content, acquisition, and support. We design, build, and maintain production agents that plug into your tools and channels.",
};

const stats = [
  { label: "Workflows automated", value: "100+", icon: FiZap },
  { label: "Avg response time", value: "<2 min", icon: FiClock },
  { label: "Channels supported", value: "10+", icon: FiMessageCircle },
  { label: "Customer satisfaction", value: "95%+", icon: FiUsers },
];

const pillars = [
  {
    title: "Done-for-you build",
    desc: "We design, architect, and ship agents tailored to your workflows instead of generic chatbots.",
    icon: FiTool,
  },
  {
    title: "Plug into your stack",
    desc: "We integrate with your CRMs, helpdesks, forms, calendars, and internal tools so agents act on real data.",
    icon: FiLayers,
  },
  {
    title: "Ongoing optimisation",
    desc: "We monitor conversations, add guardrails, and keep prompts, tools, and automations updated as you scale.",
    icon: FiTrendingUp,
  },
];

const solutions = [
  {
    title: "Customer Support Agents",
    badge: "Support",
    desc: "Triage, answer, and resolve common queries on email, chat, and social — with human-handoff for edge cases.",
    bullets: [
      "24/7 instant replies across channels",
      "Deflection for FAQs, policies, and tracking",
      "Escalation workflows for complex tickets",
    ],
  },
  {
    title: "Content & Publishing Agents",
    badge: "Content",
    desc: "Agents that draft, repurpose, and publish content to your blog, newsletter, and social accounts.",
    bullets: [
      "Research + outline generation",
      "Multi-channel repurposing (shorts, reels, posts)",
      "Hook + headline experimentation",
    ],
  },
  {
    title: "Acquisition & Lead Nurture Agents",
    badge: "Acquisition",
    desc: "Qualify, route, and warm up leads from forms, landing pages, and inbound DMs automatically.",
    bullets: [
      "Lead qualification and scoring",
      "Calendar + CRM integration",
      "Nurture sequences with clear guardrails",
    ],
  },
  {
    title: "Internal Ops & Assistant Agents",
    badge: "Ops",
    desc: "Internal copilots that help your team search docs, trigger workflows, and keep systems in sync.",
    bullets: [
      "Docs + Notion + knowledge base search",
      "Trigger automations in tools you already use",
      "Summaries, reports, and daily digests",
    ],
  },
];

const steps = [
  {
    step: "01",
    title: "Discovery & blueprint",
    desc: "We map your workflows, tools, and constraints, then design agents that actually match how your business works.",
  },
  {
    step: "02",
    title: "Build & integrate",
    desc: "We wire up tools, write prompts, define guardrails, and connect to your channels and data sources.",
  },
  {
    step: "03",
    title: "Test with real data",
    desc: "We run the agents in a safe environment, review conversations together, and tune until you’re confident.",
  },
  {
    step: "04",
    title: "Launch & improve",
    desc: "Once live, we monitor, optimise, and ship improvements based on real usage and your roadmap.",
  },
];

const compliance = [
  {
    title: "Data minimisation",
    desc: "We only store what’s required to run your workflows and follow clear retention rules.",
  },
  {
    title: "Region-aware hosting",
    desc: "We can scope your deployment to US, EU, or India-first infrastructure depending on your compliance needs.",
  },
  {
    title: "Access control",
    desc: "Role-based access, logs, and approvals around sensitive actions triggered by agents.",
  },
  {
    title: "Transparent usage",
    desc: "You always know what data is used to train or improve models. No hidden ‘black box’ magic.",
  },
];

export default function WhatWeOfferPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* HERO */}
      <section className="border-b border-gray-200 bg-gradient-to-b from-indigo-500 via-purple-500 to-indigo-600 text-white">
        <div className="max-w-6xl mx-auto px-6 py-14 md:py-20">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-10">
            <div className="flex-1">
              <span className="inline-flex items-center rounded-full bg-white/20 px-3 py-1 text-xs font-semibold tracking-[0.24em] uppercase mb-4">
                What we offer
              </span>

              <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
                Production-ready{" "}
                <span className="text-yellow-300">AI agents</span> that plug
                into your real workflows.
              </h1>

              <p className="text-sm md:text-base text-indigo-100 max-w-xl mb-6">
                IamAIgent designs, builds, and maintains custom agents for
                content, support, and operations — so your team focuses on
                strategy while agents handle the busy work.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/request-custom-agent"
                  className="inline-flex items-center justify-center rounded-full bg-white text-indigo-700 text-xs md:text-sm font-semibold px-5 py-2.5 shadow-lg shadow-indigo-900/20 hover:translate-y-[1px] transition-transform"
                >
                  Request a custom agent
                  <FiArrowRight className="ml-2 h-4 w-4" />
                </Link>

                <Link
                  href="/blogs"
                  className="inline-flex items-center justify-center rounded-full border border-white/50 text-xs md:text-sm font-medium px-5 py-2.5 hover:bg-white/10 transition-colors"
                >
                  Explore playbooks
                </Link>
              </div>
            </div>

            {/* Stats */}
            <div className="flex-1 w-full">
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-4">
                {stats.map(({ label, value, icon: Icon }) => (
                  <div
                    key={label}
                    className="rounded-2xl bg-white/20 backdrop-blur border border-white/30 px-4 py-4 text-white"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="rounded-full bg-white/25 p-2">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="text-[10px] uppercase tracking-[0.14em] text-indigo-100/90">
                        Live metric
                      </span>
                    </div>
                    <p className="text-lg font-semibold">{value}</p>
                    <p className="text-[11px] text-indigo-100/90">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-12 md:py-16">
          <div className="text-center mb-8 md:mb-10">
            <h2 className="text-2xl md:text-3xl font-semibold mb-2 text-gray-900">
              How we ship agents that actually work
            </h2>
            <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto">
              Not just prompts in a playground. We focus on the operational
              details that make agents stable, safe, and reliable.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {pillars.map(({ title, desc, icon: Icon }) => (
              <div
                key={title}
                className="rounded-2xl bg-white border border-gray-200 p-5 shadow-sm"
              >
                <div className="rounded-xl bg-indigo-100 inline-flex p-2 mb-3">
                  <Icon className="h-5 w-5 text-indigo-700" />
                </div>

                <h3 className="text-sm md:text-base font-semibold text-gray-900 mb-2">
                  {title}
                </h3>

                <p className="text-xs md:text-sm text-gray-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-12 md:py-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-2">
                Solutions built around your use-cases
              </h2>

              <p className="text-sm md:text-base text-gray-600 max-w-xl">
                We design agents that plug into your existing tools instead of
                forcing a new workflow.
              </p>
            </div>

            <p className="text-[11px] md:text-xs text-gray-500">
              Ideal for founders, operators, and lean teams.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {solutions.map((s) => (
              <div
                key={s.title}
                className="rounded-2xl bg-white border border-gray-200 p-5 shadow-sm flex flex-col"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center rounded-full bg-indigo-100 text-indigo-700 text-[11px] px-3 py-1 font-medium">
                    {s.badge}
                  </span>

                  <span className="text-[11px] text-gray-500">
                    Done-for-you setup
                  </span>
                </div>

                <h3 className="text-sm md:text-base font-semibold text-gray-900 mb-2">
                  {s.title}
                </h3>

                <p className="text-xs md:text-sm text-gray-600 mb-3">
                  {s.desc}
                </p>

                <ul className="space-y-1.5 text-xs text-gray-600 mb-4">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="mt-[3px] h-1.5 w-1.5 rounded-full bg-indigo-600" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-2">
                  <Link
                    href="/request-custom-agent"
                    className="inline-flex items-center text-[11px] font-semibold text-indigo-700 hover:underline"
                  >
                    Talk to us about this
                    <FiArrowRight className="ml-1 h-3 w-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-12 md:py-16">
          <div className="text-center mb-8 md:mb-10">
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-2">
              Our implementation process
            </h2>

            <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto">
              A simple process that takes you from idea to live agent in weeks.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-4">
            {steps.map((s) => (
              <div
                key={s.step}
                className="rounded-2xl bg-white border border-gray-200 p-5 shadow-sm"
              >
                <span className="inline-flex items-center justify-center rounded-full bg-indigo-600 text-white text-xs font-semibold w-7 h-7 mb-3">
                  {s.step}
                </span>

                <h3 className="text-sm font-semibold text-gray-900 mb-2">
                  {s.title}
                </h3>

                <p className="text-xs md:text-sm text-gray-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPLIANCE */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-12 md:py-16">
          <div className="flex flex-col md:flex-row md:items-start gap-8 mb-8">
            <div className="flex-1">
              <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-2">
                Built with trust, security, and compliance in mind
              </h2>

              <p className="text-sm md:text-base text-gray-600 max-w-xl">
                We work with businesses worldwide and follow privacy-first
                practices in every setup.
              </p>
            </div>

            <div className="flex-1 space-y-3 text-xs text-gray-600">
              <div className="inline-flex items-center rounded-full bg-green-100 text-green-800 px-3 py-1 text-[11px] font-semibold mb-2">
                <FiShield className="mr-1.5 h-3 w-3" />
                Security-first defaults
              </div>
              <p>
                We wire agents into your stack using best practices for data
                isolation, logging, and access control.
              </p>

              <p>
                Need DPA, region-specific routing, audit trails, or more?
                We architect that upfront.
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-4">
            {compliance.map((c) => (
              <div
                key={c.title}
                className="rounded-2xl bg-gray-50 border border-gray-200 p-5 shadow-sm"
              >
                <h3 className="text-sm font-semibold text-gray-900 mb-2">
                  {c.title}
                </h3>
                <p className="text-xs md:text-sm text-gray-600">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

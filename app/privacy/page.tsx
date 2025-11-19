// app/privacy-policy/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | IamAIgent",
  description:
    "Learn how IamAIgent collects, uses, and protects your information. Designed to comply with Indian law, GDPR, and global privacy standards.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">

      {/* UPDATED HERO – matches all other legal pages */}
      <section className="border-b border-gray-200/60 dark:border-gray-800 bg-gradient-to-b from-indigo-500 via-purple-500 to-indigo-600 text-white">
        <div className="max-w-4xl mx-auto px-6 py-12 md:py-16">
          <p className="text-xs uppercase tracking-[0.25em] text-indigo-100 mb-3">
            Privacy policy
          </p>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            How your data is collected, used, and protected.
          </h1>
          <p className="text-sm md:text-base text-indigo-100 max-w-2xl">
            Your privacy matters. This page explains how IamAIgent handles
            personal and business data across our services, in compliance with
            Indian law and international standards such as GDPR.
          </p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="max-w-4xl mx-auto px-6 py-10 md:py-14 space-y-10">

        <div className="rounded-2xl bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
          <h2 className="text-lg md:text-xl font-semibold mb-2">
            1. Information we collect
          </h2>
          <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
            We collect information necessary to provide our services and improve
            your experience. This includes:
          </p>
          <ul className="list-disc pl-6 text-sm text-gray-700 dark:text-gray-300 space-y-2">
            <li>Personal info (name, email, company details)</li>
            <li>Usage data (site activity, device information)</li>
            <li>Content you provide (agent instructions, project descriptions)</li>
            <li>Platform integrations you connect</li>
          </ul>
        </div>

        <div className="rounded-2xl bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
          <h2 className="text-lg md:text-xl font-semibold mb-2">
            2. How we use your information
          </h2>

          <p className="text-sm text-gray-700 dark:text-gray-300">
            We use your data to:
          </p>

          <ul className="list-disc pl-6 text-sm text-gray-700 dark:text-gray-300 space-y-2 mt-2">
            <li>Build, maintain, and optimise your AI agents</li>
            <li>Communicate with you about projects and updates</li>
            <li>Improve our product, reliability, and support</li>
            <li>Comply with legal and regulatory requirements</li>
          </ul>
        </div>

        <div className="rounded-2xl bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
          <h2 className="text-lg md:text-xl font-semibold mb-2">
            3. Data storage & security
          </h2>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            We follow strict data protection practices, including encryption,
            access controls, and region-aware hosting options. Sensitive data is
            only stored when required for your agent workflows.
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
          <h2 className="text-lg md:text-xl font-semibold mb-2">
            4. Sharing of information
          </h2>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            We do not sell your information. Data is only shared with trusted
            processors (email, hosting, analytics) that adhere to strict privacy
            standards.
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
          <h2 className="text-lg md:text-xl font-semibold mb-2">
            5. GDPR & international users
          </h2>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            Users in the EU/EEA, UK, and other regions have the right to:
          </p>
          <ul className="list-disc pl-6 text-sm text-gray-700 dark:text-gray-300 space-y-2 mt-2">
            <li>Access, correct, or delete their data</li>
            <li>Request a copy of stored information</li>
            <li>Withdraw consent at any time</li>
          </ul>
        </div>

        <div className="rounded-2xl bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
          <h2 className="text-lg md:text-xl font-semibold mb-2">
            6. Contact us
          </h2>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            If you have privacy-related questions, email us at:{" "}
            <span className="font-semibold">legal@iamaiagent.com</span>
          </p>
        </div>

      </section>
    </main>
  );
}

// app/terms/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | IamAIgent",
  description:
    "Read the terms that govern the use of IamAIgent services, AI agents, and website.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      
      {/* UPDATED HERO – now matches /what-we-offer & other legal pages */}
      <section className="border-b border-gray-200/60 dark:border-gray-800 bg-gradient-to-b from-indigo-500 via-purple-500 to-indigo-600 text-white">
        <div className="max-w-4xl mx-auto px-6 py-12 md:py-16">
          <p className="text-xs uppercase tracking-[0.25em] text-indigo-100 mb-3">
            Terms of service
          </p>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            The rules & responsibilities for using our services.
          </h1>
          <p className="text-sm md:text-base text-indigo-100 max-w-2xl">
            These terms outline your rights, obligations, and the legal
            agreement between you and IamAIgent.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="max-w-4xl mx-auto px-6 py-10 md:py-14 space-y-10">
        
        <div className="rounded-2xl bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
          <h2 className="text-lg md:text-xl font-semibold mb-2">
            1. Acceptance of terms
          </h2>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            Using our website or services means you agree to these terms. If you
            don’t agree, please do not continue using IamAIgent.
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
          <h2 className="text-lg md:text-xl font-semibold mb-2">
            2. Use of services
          </h2>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            You agree not to misuse our AI agents or automation tools,
            including— but not limited to— unlawful content, spam, fraud,
            impersonation, or harmful activities.
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
          <h2 className="text-lg md:text-xl font-semibold mb-2">
            3. Intellectual property
          </h2>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            All branding, content, workflows, and agent architectures created by
            IamAIgent remain our intellectual property unless expressly agreed
            otherwise in writing.
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
          <h2 className="text-lg md:text-xl font-semibold mb-2">
            4. Limitation of liability
          </h2>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            We provide services on a best-effort basis. We are not liable for
            indirect or consequential damages, loss of data, revenue, or
            business interruptions.
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
          <h2 className="text-lg md:text-xl font-semibold mb-2">
            5. Termination
          </h2>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            IamAIgent may suspend access if terms are violated or services are
            misused. You may terminate usage at any time.
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
          <h2 className="text-lg md:text-xl font-semibold mb-2">
            6. Governing law
          </h2>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            These terms are governed by the laws of India. Any disputes will be
            handled under Indian jurisdiction.
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
          <h2 className="text-lg md:text-xl font-semibold mb-2">
            7. Contact
          </h2>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            For any legal concerns or clarifications, contact:{" "}
            <span className="font-semibold">legal@iamaiagent.com</span>
          </p>
        </div>
      </section>
    </main>
  );
}

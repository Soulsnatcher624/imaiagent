// app/cookies/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy | IamAIgent",
  description:
    "Learn how IamAIgent uses cookies and similar technologies to keep the site secure, reliable, and personalised.",
};

export default function CookiesPage() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      
      {/* UPDATED HERO COLOURS → MATCHES /what-we-offer */}
      <section className="border-b border-gray-200/70 dark:border-gray-800 bg-gradient-to-b from-indigo-500 via-purple-500 to-indigo-600 text-white">
        <div className="max-w-4xl mx-auto px-6 py-12 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-indigo-100 mb-3">
            Cookie policy
          </p>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            How we use cookies &amp; similar technologies.
          </h1>
          <p className="text-sm md:text-base text-indigo-100 max-w-2xl">
            This page explains what cookies are, how we use them at IamAIgent,
            and the choices you have — especially if you&apos;re visiting from
            the EU, UK, or other regions with specific privacy rules.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-10 md:py-14 space-y-8 md:space-y-10">
        
        <section className="rounded-2xl bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 p-5 md:p-6 shadow-sm">
          <h2 className="text-lg md:text-xl font-semibold mb-2">
            What are cookies?
          </h2>
          <p className="text-xs md:text-sm text-gray-700 dark:text-gray-300">
            Cookies are small text files that a website stores on your device.
            They help the site remember your preferences, keep you signed in,
            and understand how people use the product so we can improve it.
            We may also use similar technologies like local storage or pixels
            that behave in a comparable way.
          </p>
        </section>

        <section className="rounded-2xl bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 p-5 md:p-6 shadow-sm space-y-4">
          <h2 className="text-lg md:text-xl font-semibold">
            Types of cookies we use
          </h2>
          <div className="grid gap-4 md:grid-cols-2 text-xs md:text-sm text-gray-700 dark:text-gray-300">
            <div>
              <h3 className="font-semibold mb-1">Strictly necessary</h3>
              <p>
                Required for the site to function, for example to keep you
                logged in, protect forms from abuse, and route traffic safely.
                These cannot be switched off in our systems.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-1">Performance &amp; analytics</h3>
              <p>
                Help us understand which pages are visited, how people move
                through the site, and where we can improve the experience. We
                use this in an aggregated and anonymised way.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-1">Functional</h3>
              <p>
                Remember choices you make — such as language, theme, or cookie
                settings — so you don&apos;t have to configure them every time.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-1">Marketing (limited)</h3>
              <p>
                In the future, we may use privacy-respecting tools to measure
                campaign performance or run remarketing. If we do, we&apos;ll
                ask for consent where required.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 p-5 md:p-6 shadow-sm space-y-3">
          <h2 className="text-lg md:text-xl font-semibold">
            Your choices &amp; control
          </h2>
          <ul className="space-y-2 text-xs md:text-sm text-gray-700 dark:text-gray-300">
            <li>
              <span className="font-semibold">Browser settings.</span> Most
              browsers let you block or delete cookies. Doing this may impact
              some features (for example, staying logged in).
            </li>
            <li>
              <span className="font-semibold">
                Region-specific consent banners.
              </span>{" "}
              If you visit from the EU, UK, or similar regions, we aim to show a
              consent banner where you can manage non-essential cookies.
            </li>
            <li>
              <span className="font-semibold">Do Not Track.</span> Where
              possible, we respect browser or device-level privacy preferences.
            </li>
          </ul>
        </section>

        <section className="rounded-2xl bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 p-5 md:p-6 shadow-sm space-y-3">
          <h2 className="text-lg md:text-xl font-semibold">
            International visitors
          </h2>
          <p className="text-xs md:text-sm text-gray-700 dark:text-gray-300">
            IamAIgent works with customers in India, Europe, and North America.
            Our goal is to align our cookie and tracking practices with regional
            privacy laws such as the GDPR in the EU/EEA, the UK GDPR, and
            similar frameworks. Where there is a conflict between this policy
            and local law, we&apos;ll follow the stricter standard.
          </p>
        </section>

        <section className="rounded-2xl bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 p-5 md:p-6 shadow-sm space-y-3">
          <h2 className="text-lg md:text-xl font-semibold">Contact us</h2>
          <p className="text-xs md:text-sm text-gray-700 dark:text-gray-300">
            If you have questions about this cookie policy or how your data is
            used, you can contact us via the request form on the site or using
            the email address listed in our privacy &amp; legal pages.
          </p>
          <p className="text-[11px] text-gray-500 dark:text-gray-400">
            Last updated: {new Date().getFullYear()}
          </p>
        </section>
      </section>
    </main>
  );
}

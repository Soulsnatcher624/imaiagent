export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center">
      {/* HERO SECTION */}
      <section className="px-6 py-24">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          Automate Your Digital Workflow with{" "}
          <span className="text-indigo-600">AI Agents</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto mb-8">
          Launch AI-powered automation for blogs, Instagram, Telegram, and more.
          Choose an agent, connect your account, and let automation do the rest.
        </p>
        <div className="flex gap-4 justify-center">
          <a
            href="/pricing"
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Get Started
          </a>
          <a
            href="/contact"
            className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition"
          >
            Contact Us
          </a>
        </div>
      </section>

      {/* WHAT WE OFFER */}
      <section className="w-full bg-white py-20 px-6 border-t border-gray-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">
            What We Offer
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "AI Blog Automation",
                desc: "From keyword research to SEO-optimized publishing — done automatically.",
              },
              {
                title: "Instagram Growth Agent",
                desc: "Generate, schedule, and post high-engagement content daily.",
              },
              {
                title: "Human-in-the-Loop Review",
                desc: "Every task is reviewed by a real expert before going live.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-gray-50 p-8 rounded-xl border hover:shadow-md transition"
              >
                <h3 className="text-xl font-semibold text-indigo-600 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="w-full bg-indigo-50 py-20 px-6">
        <div className="max-w-6xl mx-auto text-left">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
            Why Choose IamAIgent?
          </h2>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: "Human + AI Efficiency",
                desc: "We combine automation with human supervision for 100% reliability.",
              },
              {
                title: "No Missed Deadlines",
                desc: "Your blog or social post schedule runs like clockwork, even while you sleep.",
              },
              {
                title: "Data Privacy First",
                desc: "We encrypt all sensitive data — your content, credentials, and customer info stay safe.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="bg-white p-8 rounded-xl border text-center hover:shadow-lg transition"
              >
                <h3 className="text-xl font-semibold text-indigo-600 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS */}
      <section className="w-full bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
            What Our Customers Say
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Ananya Sharma",
                quote:
                  "Their AI agents run my content pipeline seamlessly. I’ve gained 3x engagement!",
              },
              {
                name: "Rohit Deshmukh",
                quote:
                  "My blog traffic doubled in 2 weeks after automating with IamAIgent.",
              },
              {
                name: "Meera Patel",
                quote:
                  "The human review team ensures every post looks polished — zero errors!",
              },
            ].map((r) => (
              <div
                key={r.name}
                className="bg-gray-50 p-8 rounded-xl border hover:shadow-md transition"
              >
                <p className="italic text-gray-700 mb-4">“{r.quote}”</p>
                <p className="font-semibold text-gray-900">— {r.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full bg-indigo-600 py-20 text-white text-center">
        <h2 className="text-3xl font-bold mb-6">Ready to Automate Smarter?</h2>
        <p className="text-indigo-100 mb-8">
          Get your AI-powered content engine running today. Human-guided, always
          on.
        </p>
        <a
          href="/pricing"
          className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          View Plans
        </a>
      </section>
    </main>
  );
}

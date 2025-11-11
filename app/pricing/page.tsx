"use client";

import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function PricingPage() {
  const [loading, setLoading] = useState(false);

  const handlePayment = async (plan: string, amount: number) => {
    setLoading(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ agentType: plan, amount }),
      });
      const data = await res.json();
      if (!data?.order?.id) throw new Error("Order failed");

      if (!(window as any).Razorpay) {
        await new Promise((resolve) => {
          const script = document.createElement("script");
          script.src = "https://checkout.razorpay.com/v1/checkout.js";
          script.onload = resolve;
          document.body.appendChild(script);
        });
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: data.order.amount,
        currency: "INR",
        name: "IamAIgent",
        description: `${plan} plan`,
        order_id: data.order.id,
        handler: (response: any) => {
          toast.success("Payment successful 🎉");
          console.log("Payment:", response);
        },
        theme: { color: "#4F46E5" },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (error) {
      toast.error("Payment failed");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const plans = [
    {
      name: "Blog Agent",
      price: 499,
      desc: "AI-driven blog automation that researches, writes & posts SEO-ready content.",
      features: [
        "AI Content Creation",
        "Auto Publishing",
        "Weekly SEO Audit",
        "Human Review Included",
      ],
      gradient: "from-indigo-500 to-purple-500",
    },
    {
      name: "Instagram Agent",
      price: 699,
      desc: "Boost your social media presence with AI-generated & scheduled posts.",
      features: [
        "AI Caption Generation",
        "Post Scheduling",
        "Hashtag Optimization",
        "Performance Insights",
      ],
      gradient: "from-pink-500 to-rose-500",
    },
    {
      name: "All-in-One Agent",
      price: 999,
      desc: "Get complete blog + social automation — with real-time human monitoring.",
      features: [
        "All Blog & Insta Features",
        "Priority Human Support",
        "24/7 Monitoring",
        "Analytics Dashboard",
      ],
      gradient: "from-teal-500 to-cyan-500",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 py-16 px-6">
      <Toaster position="top-center" />
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Choose Your AI Agent Plan
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Empower your business with AI-driven automation — backed by human
          oversight for precision & reliability.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className="relative bg-white rounded-2xl border hover:shadow-2xl transition-all duration-300 p-8 overflow-hidden group"
          >
            <div
              className={`absolute inset-0 opacity-10 bg-gradient-to-r ${plan.gradient} rounded-2xl`}
            ></div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              {plan.name}
            </h2>
            <p className="text-gray-600 mb-6">{plan.desc}</p>
            <p className="text-4xl font-bold text-indigo-600 mb-4">
              ₹{plan.price}
              <span className="text-sm text-gray-500 font-medium">/month</span>
            </p>

            <ul className="text-gray-700 mb-8 space-y-2 text-left">
              {plan.features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="text-green-600">✓</span>
                  {f}
                </li>
              ))}
            </ul>

            <button
              onClick={() => handlePayment(plan.name, plan.price)}
              disabled={loading}
              className={`w-full py-3 rounded-lg text-white font-semibold bg-gradient-to-r ${plan.gradient} hover:opacity-90 transition`}
            >
              {loading ? "Processing..." : "Buy Now"}
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}

"use client";

import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { motion } from "framer-motion";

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

  // Plans setup
  const plans = [
    {
      name: "Blog Automation Agent",
      price: 399,
      desc: "AI-driven automation that researches, writes, and posts SEO-optimized blogs — all with human-in-the-loop precision.",
      features: [
        "AI Research + Writing",
        "SEO Optimization",
        "Auto Publishing",
        "Weekly Reports",
        "Human Review System",
      ],
      active: true,
      gradient: "from-indigo-500 to-purple-500",
    },
    // --- Placeholders for upcoming automation agents ---
    {
      name: "Instagram Agent",
      desc: "AI that manages your content, captions, and hashtags seamlessly.",
      gradient: "from-pink-500 to-rose-500",
      active: false,
    },
    {
      name: "LinkedIn Growth Agent",
      desc: "Automate post scheduling and engagement on LinkedIn.",
      gradient: "from-blue-500 to-cyan-500",
      active: false,
    },
    {
      name: "Email Marketing Agent",
      desc: "Smart AI for automated newsletters & campaign optimization.",
      gradient: "from-amber-500 to-orange-500",
      active: false,
    },
    {
      name: "YouTube Automation Agent",
      desc: "Script, title, and thumbnail generation — all in one workflow.",
      gradient: "from-teal-500 to-emerald-500",
      active: false,
    },
    {
      name: "All-in-One Business Suite",
      desc: "A unified automation package for complete digital operations.",
      gradient: "from-slate-500 to-gray-700",
      active: false,
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 py-16 px-6">
      <Toaster position="top-center" />

      {/* === Hero Section === */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-20"
      >
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
          Choose Your <span className="text-indigo-600">AI Agent</span> Plan
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          Automate your workflow effortlessly — whether it’s blogs, social media,
          or email campaigns. Start with one agent, expand anytime.
        </p>
      </motion.div>

      {/* === Pricing Grid === */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{
              rotateY: 6,
              rotateX: -4,
              boxShadow: "0 25px 40px rgba(0,0,0,0.15)",
              transition: { type: "spring", stiffness: 200, damping: 14 },
            }}
            className={`relative group bg-white border rounded-2xl p-8 overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 flex flex-col justify-between h-full min-h-[420px] [transform-style:preserve-3d]`}
          >
            {/* Animated shimmer background for active card */}
            {plan.active && (
              <motion.div
                className={`absolute inset-0 bg-gradient-to-r ${plan.gradient} opacity-10 rounded-2xl`}
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  backgroundSize: "200% 200%",
                }}
              />
            )}

            {/* Mystery blur overlay for inactive cards */}
            {!plan.active && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="absolute inset-0 backdrop-blur-[10px] bg-white/40 z-10 flex items-center justify-center rounded-2xl overflow-hidden"
              >
                {/* Pulsing glow behind the badge */}
                <motion.div
                  className="absolute w-40 h-40 rounded-full bg-gradient-to-r from-indigo-400/40 to-purple-400/40 blur-2xl"
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.4, 0.7, 0.4],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                {/* Main badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 0 25px rgba(99,102,241,0.4)",
                    transition: { type: "spring", stiffness: 250 },
                  }}
                  className="relative px-6 py-3 bg-white text-gray-900 text-lg font-semibold rounded-xl shadow-lg ring-1 ring-gray-300 z-10"
                >
                  Coming Soon 🚀
                </motion.div>
              </motion.div>
            )}

            {/* Card content (blurred if inactive) */}
            <div
              className={`relative z-20 flex flex-col flex-grow ${!plan.active ? "blur-[3px] select-none pointer-events-none" : ""
                }`}
            >
              <div className="flex-grow">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h2>
                <p className="text-gray-600 mb-6">{plan.desc}</p>

                {plan.active && (
                  <>
                    <p className="text-4xl font-bold text-indigo-600 mb-4">
                      ₹{plan.price}
                      <span className="text-sm text-gray-500 font-medium">
                        /month
                      </span>
                    </p>

                    <ul className="text-gray-700 mb-8 space-y-2 text-left">
                      {plan.features?.map((f) => (
                        <li key={f} className="flex items-center gap-2">
                          <span className="text-green-600">✓</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>

              {/* CTA button */}
              <motion.button
                whileHover={{ scale: plan.active ? 1.05 : 1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => plan.active && handlePayment(plan.name, plan.price!)}
                disabled={loading || !plan.active}
                className={`relative z-30 w-full mt-auto py-3 rounded-lg font-semibold text-white ${plan.active
                  ? `bg-gradient-to-r ${plan.gradient} hover:shadow-lg`
                  : "bg-gray-400 cursor-not-allowed"
                  } transition duration-300`}
              >
                {plan.active
                  ? loading
                    ? "Processing..."
                    : "Buy Now"
                  : "Coming Soon"}
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </main>
  );
}

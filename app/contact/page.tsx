"use client";

import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import { motion } from "framer-motion";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: any) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error);

      toast.success("Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
    } catch {
      toast.error("Could not send your message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 py-16 px-6">
      <Toaster />

      {/* HERO */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
          Get in <span className="text-indigo-600">Touch</span>
        </h1>
        <p className="text-gray-600 max-w-xl mx-auto text-lg">
          Have questions? Need automation advice? Our team is here to help.
        </p>
      </div>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
        {/* LEFT: Contact Details */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white p-8 rounded-2xl shadow-md border"
        >
          <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
          <p className="text-gray-600 mb-6">
            Reach out to us directly—we usually respond within 2 hours.
          </p>

          <div className="space-y-4">
            <p className="flex items-center gap-3 text-gray-700">
              <FiMail className="text-indigo-600" /> legal@iamaiagent.com
            </p>
            <p className="flex items-center gap-3 text-gray-700">
              <FiPhone className="text-indigo-600" /> +91 8707564301
            </p>
            <p className="flex items-center gap-3 text-gray-700">
              <FiMapPin className="text-indigo-600" /> India (Remote Agency)
            </p>
          </div>

          <a
            href="https://wa.me/918707564301?text=Hi%20IamAIgent%20team!"
            target="_blank"
            className="mt-6 inline-block bg-green-600 text-white px-5 py-3 rounded-lg text-sm font-semibold hover:bg-green-700 transition"
          >
            Chat on WhatsApp →
          </a>
        </motion.div>

        {/* RIGHT: FORM */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white p-8 rounded-2xl shadow-md border flex flex-col gap-4"
        >
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-indigo-500"
            placeholder="Your Name"
            required
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-indigo-500"
            placeholder="Your Email"
            required
          />
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-indigo-500"
            rows={5}
            placeholder="Your Message"
            required
          ></textarea>

          <button
            type="submit"
            disabled={loading}
            className="bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 font-semibold disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </motion.form>
      </div>
    </main>
  );
}

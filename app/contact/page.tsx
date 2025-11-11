"use client";

import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Temporary placeholder: we'll hook this to an email API later
      await new Promise((resolve) => setTimeout(resolve, 1200));
      toast.success("Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
    } catch {
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 py-16 px-6 text-center">
      <Toaster position="top-center" />
      <h1 className="text-4xl font-bold mb-8 text-gray-900">Contact Us</h1>
      <p className="text-gray-600 mb-10 max-w-xl mx-auto">
        Have a question or want to discuss automation? We’re just one message away.
      </p>

      <div className="max-w-md mx-auto bg-white rounded-xl shadow p-6">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name"
            className="border rounded-lg p-3 w-full"
            required
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Your Email"
            className="border rounded-lg p-3 w-full"
            required
          />
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Your Message"
            rows={4}
            className="border rounded-lg p-3 w-full"
            required
          ></textarea>

          <button
            type="submit"
            disabled={loading}
            className="bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 disabled:opacity-60"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-500">Or chat directly on WhatsApp:</p>
          <a
            href="https://wa.me/919999999999" // Replace with your real business WhatsApp number
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-600 font-semibold mt-2 inline-block"
          >
            Message on WhatsApp →
          </a>
        </div>
      </div>
    </main>
  );
}

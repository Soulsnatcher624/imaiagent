"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaTwitter, FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative mt-24 bg-gradient-to-b from-gray-50 to-white border-t overflow-hidden">
      {/* Subtle animated gradient glow */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 blur-3xl opacity-70"
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{ backgroundSize: "200% 200%" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-4">
        {/* Logo + tagline */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-indigo-600">IamAIgent</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            Empowering your workflow with automation — blending human creativity with AI precision.
          </p>
        </div>

        {/* Menu */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Product</h3>
          <ul className="space-y-2 text-gray-600">
            {["Home", "Pricing", "Contact", "Sign In"].map((item) => (
              <li key={item}>
                <Link
                  href={item === "Sign In" ? "/api/auth/signin" : `/${item.toLowerCase()}`}
                  className="hover:text-indigo-600 transition-colors duration-300"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Resources</h3>
          <ul className="space-y-2 text-gray-600">
            <li className="hover:text-indigo-600 transition-colors duration-300">Blog Automation</li>
            <li className="hover:text-indigo-600 transition-colors duration-300">Instagram Automation</li>
            <li className="hover:text-indigo-600 transition-colors duration-300">Youtube Automation</li>
            <li className="hover:text-indigo-600 transition-colors duration-300">LinkedIn Automation</li>
          </ul>
        </div>

        {/* Social / Legal */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Connect</h3>
          <div className="flex gap-4 mb-4">
            {[
              { icon: FaTwitter, link: "https://twitter.com" },
              { icon: FaInstagram, link: "https://instagram.com" },
              { icon: FaFacebookF, link: "https://facebook.com" },
              { icon: FaLinkedinIn, link: "https://linkedin.com" },
            ].map(({ icon: Icon, link }) => (
              <motion.a
                key={link}
                href={link}
                target="_blank"
                whileHover={{ scale: 1.15, y: -2 }}
                className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-indigo-600 hover:text-white transition-all duration-300 shadow-sm"
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </div>

          <ul className="space-y-2 text-gray-600">
            <li><Link href="/privacy" className="hover:text-indigo-600 transition-colors duration-300">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-indigo-600 transition-colors duration-300">Terms & Conditions</Link></li>
            <li><a href="mailto:support@iamaigent.com" className="hover:text-indigo-600 transition-colors duration-300">Support</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-gray-200 py-6 text-center text-sm text-gray-500">
        <motion.div
          className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
          animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ backgroundSize: "200% 200%" }}
        />
        © {new Date().getFullYear()} IamAIgent — Crafted with ❤️.
      </div>
    </footer>
  );
}

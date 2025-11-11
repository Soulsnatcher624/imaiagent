import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-20">
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10 text-sm">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Menu</h3>
          <ul className="space-y-2 text-gray-600">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/pricing">Pricing</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/signin">Sign In</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Resources</h3>
          <ul className="space-y-2 text-gray-600">
            <li><Link href="/privacy">Privacy Policy</Link></li>
            <li><Link href="/terms">Terms & Conditions</Link></li>
            <li><a href="mailto:support@iamaigent.com">Support</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Discover</h3>
          <ul className="space-y-2 text-gray-600">
            <li>AI Blog Agents</li>
            <li>Instagram Automation</li>
            <li>Telegram AI Assistant</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Follow Us</h3>
          <ul className="space-y-2 text-gray-600">
            <li><a href="https://twitter.com/" target="_blank">Twitter</a></li>
            <li><a href="https://instagram.com/" target="_blank">Instagram</a></li>
            <li><a href="https://linkedin.com/" target="_blank">LinkedIn</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t py-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} IamAIgent. All rights reserved.
      </div>
    </footer>
  );
}

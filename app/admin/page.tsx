"use client";

import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import AdminGuard from "@/lib/AdminGuard";

// Convert slug → Pretty name
function prettyAgentName(slug: string | null | undefined) {
  if (!slug) return "—";

  const cleaned = slug.replace(/-automation-agent$/i, "");
  return cleaned
    .split("-")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join(" ");
}

// Convert paise → ₹ format
function formatINR(paise: number | null | undefined) {
  if (!paise) return "—";
  return `₹${(paise / 100).toFixed(2)}`;
}

// Show plan list price from planId
function priceFromPlan(planId: string) {
  if (planId === "starter") return "$29.00";
  if (planId === "growth") return "$199.00";
  if (planId === "agency") return "$369.00";
  return "—";
}

type AdminSection =
  | "overview"
  | "orders"
  | "users"
  | "payments"
  | "system"
  | "security"
  | "content"
  | "audit";

const SECTION_LABELS: Record<AdminSection, string> = {
  overview: "Overview",
  orders: "Orders",
  users: "Users",
  payments: "Payments",
  system: "System",
  security: "Security",
  content: "Content",
  audit: "Audit / Logs",
};

const SECTION_TABS: Record<AdminSection, string[]> = {
  overview: ["Summary", "Signals"],
  orders: ["All Orders", "Recent", "By Plan"],
  users: ["Directory", "Invites", "Flags"],
  payments: ["Providers", "Webhooks", "Failures", "Transactions"],
  system: ["Cookies", "Maintenance", "Feature Toggles"],
  security: ["Access", "Sessions", "Rate Limits"],
  content: ["Blog", "Agents Copy", "System Messages"],
  audit: ["Events", "Admin Actions", "Exports"],
};

export default function AdminPanel() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [section, setSection] = useState<AdminSection>("orders");
  const [activeTab, setActiveTab] = useState<string>(
    SECTION_TABS["orders"][0]
  );

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/orders");

      if (!res.ok) {
        toast.error("Could not load orders");
        setOrders([]);
        return;
      }

      const text = await res.text();
      const data = text ? JSON.parse(text) : [];
      setOrders(data);
    } catch (err) {
      console.error("Fetch orders error:", err);
      toast.error("Server error while loading orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleSectionChange = (next: AdminSection) => {
    setSection(next);
    setActiveTab(SECTION_TABS[next][0]);
    setSidebarOpen(false);
  };

  const renderSectionContent = () => {
    if (section === "orders") {
      if (loading) {
        return (
          <p className="text-sm text-gray-800">
            Loading orders from /api/orders…
          </p>
        );
      }

      return (
        <div className="border border-gray-400 bg-[#f5efe2] overflow-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#e5dcc8] border-b border-gray-500">
                <th className="px-3 py-2">Created</th>
                <th className="px-3 py-2">User</th>
                <th className="px-3 py-2">Agent</th>
                <th className="px-3 py-2">Plan</th>
                <th className="px-3 py-2">Amount</th>
                <th className="px-3 py-2">Payment</th>
                <th className="px-3 py-2">Order ID</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((o) => {
                const created = new Date(o.createdAt).toLocaleString("en-IN", {
                  dateStyle: "medium",
                  timeStyle: "short",
                });

                return (
                  <tr
                    key={o.id}
                    className="border-b border-gray-300 bg-[#f8f2e7] hover:bg-[#f0e6d4]"
                  >
                    <td className="px-3 py-2 align-top">{created}</td>

                    <td className="px-3 py-2 align-top">
                      <div className="flex flex-col">
                        <span>{o.user?.name || "—"}</span>
                        <span className="text-[11px] text-gray-700">
                          {o.user?.email || "Guest / no login"}
                        </span>
                      </div>
                    </td>

                    <td className="px-3 py-2 align-top">
                      {prettyAgentName(o.agentSlug)}
                    </td>

                    <td className="px-3 py-2 align-top">
                      <div className="flex flex-col">
                        <span className="capitalize font-medium">
                          {o.planId} ({o.billingCycle})
                        </span>
                        <span className="text-[11px] text-gray-700">
                          List price: {priceFromPlan(o.planId)}
                        </span>
                      </div>
                    </td>

                    <td className="px-3 py-2 align-top">
                      {formatINR(o.amount)}
                    </td>

                    <td className="px-3 py-2 align-top">
                      <span
                        className={`px-2 py-1 text-[11px] font-semibold border ${
                          o.status === "PAID"
                            ? "border-emerald-700 text-emerald-800"
                            : "border-red-700 text-red-800"
                        }`}
                      >
                        {o.status}
                      </span>

                      {o.paymentId && (
                        <div className="text-[10px] text-gray-700 mt-1">
                          PID: {o.paymentId}
                        </div>
                      )}
                    </td>

                    <td className="px-3 py-2 align-top text-[10px] break-all max-w-[220px]">
                      {o.orderId}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      );
    }

    // Placeholder flat views for other sections (data-first, no decoration)
    return (
      <div className="border border-gray-500 bg-[#f5efe2] p-4 text-sm">
        <p className="mb-2 font-semibold">
          {SECTION_LABELS[section]} · {activeTab}
        </p>
        <p className="text-xs text-gray-800">
          No dedicated view implemented yet. Use direct database access or
          internal tools as necessary.
        </p>
      </div>
    );
  };

  return (
    <AdminGuard>
      <div className="min-h-screen bg-[#f3ebdd] text-gray-900">
        <Toaster position="top-center" />
        <div className="flex min-h-screen">
          {/* LEFT SIDEBAR */}
          <aside
            className={`${
              sidebarOpen ? "block" : "hidden"
            } fixed inset-y-0 left-0 z-30 w-60 bg-[#f0e6d4] border-r border-gray-500 md:static md:block`}
          >
            <div className="h-full flex flex-col">
              <div className="px-4 py-4 border-b border-gray-500 flex items-center justify-between">
                <span className="text-sm font-semibold tracking-wide">
                  IamAIgent Admin
                </span>
                <button
                  className="md:hidden text-xs border border-gray-600 px-2 py-1"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Hide sidebar"
                >
                  ✕
                </button>
              </div>

              <nav className="flex-1 px-2 py-4 space-y-1 text-sm">
                {(
                  [
                    "overview",
                    "orders",
                    "users",
                    "payments",
                    "system",
                    "security",
                    "content",
                    "audit",
                  ] as AdminSection[]
                ).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleSectionChange(key)}
                    className={`w-full text-left px-3 py-2 border border-transparent ${
                      section === key
                        ? "bg-[#e1d5bf] border-gray-600 font-semibold"
                        : "bg-transparent hover:bg-[#e9deca]"
                    }`}
                  >
                    {SECTION_LABELS[key]}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* MAIN COLUMN */}
          <div className="flex-1 flex flex-col min-w-0">
            {/* HEADER */}
            <header className="border-b border-gray-500 bg-[#f3ebdd] px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className="md:hidden text-xs border border-gray-700 px-2 py-1"
                  onClick={() => setSidebarOpen(true)}
                  aria-label="Show sidebar"
                >
                  ☰
                </button>
                <h1 className="text-base font-semibold uppercase tracking-wide">
                  Admin Control Panel
                </h1>
              </div>
              <div className="text-xs text-gray-800">
                Active section:{" "}
                <span className="font-semibold">
                  {SECTION_LABELS[section]}
                </span>
              </div>
            </header>

            {/* SECTION TABS */}
            <div className="border-b border-gray-500 bg-[#ede3cf] px-4">
              <div className="flex flex-wrap gap-3 text-xs">
                {SECTION_TABS[section].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`px-2.5 py-2 border-b-2 ${
                      activeTab === tab
                        ? "border-gray-900 font-semibold"
                        : "border-transparent"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* CONTENT AREA */}
            <main className="flex-1 px-4 py-4 md:px-6 md:py-6">
              {renderSectionContent()}
            </main>
          </div>
        </div>
      </div>
    </AdminGuard>
  );
}

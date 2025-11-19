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

export default function AdminPanel() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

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

  return (
    <AdminGuard>
      <main className="min-h-screen bg-gray-50 py-16 px-4 md:px-8">
        <Toaster position="top-center" />

        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Admin Dashboard
        </h1>

        {loading ? (
          <p className="text-center text-gray-500">Loading orders...</p>
        ) : (
          <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-xl p-6 overflow-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-indigo-50">
                  <th className="p-3 text-sm">Created</th>
                  <th className="p-3 text-sm">User</th>
                  <th className="p-3 text-sm">Agent</th>
                  <th className="p-3 text-sm">Plan</th>
                  <th className="p-3 text-sm">Amount</th>
                  <th className="p-3 text-sm">Payment</th>
                  <th className="p-3 text-sm">Order ID</th>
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
                      className="border-b hover:bg-gray-50 transition"
                    >
                      <td className="p-3 text-xs">{created}</td>

                      <td className="p-3 text-xs">
                        <div className="flex flex-col">
                          <span>{o.user?.name || "—"}</span>
                          <span className="text-gray-500 text-[11px]">
                            {o.user?.email || "Guest / no login"}
                          </span>
                        </div>
                      </td>

                      <td className="p-3 text-xs">
                        {prettyAgentName(o.agentSlug)}
                      </td>

                      <td className="p-3 text-xs">
                        <div className="flex flex-col">
                          <span className="capitalize font-medium">
                            {o.planId} ({o.billingCycle})
                          </span>
                          <span className="text-[11px] text-gray-500">
                            List price: {priceFromPlan(o.planId)}
                          </span>
                        </div>
                      </td>

                      <td className="p-3 text-xs">
                        {formatINR(o.amount)}
                      </td>

                      <td className="p-3 text-xs">
                        <span
                          className={`px-2 py-1 rounded-full text-[11px] font-semibold ${
                            o.status === "PAID"
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {o.status}
                        </span>

                        {o.paymentId && (
                          <div className="text-[10px] text-gray-500 mt-1">
                            PID: {o.paymentId}
                          </div>
                        )}
                      </td>

                      <td className="p-3 text-[10px] break-all max-w-[200px]">
                        {o.orderId}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </AdminGuard>
  );
}

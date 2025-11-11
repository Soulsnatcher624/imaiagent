"use client";

import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import AdminGuard from "@/lib/AdminGuard";

export default function AdminPanel() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await fetch("/api/orders");

      if (!res.ok) {
        console.error("Failed to fetch orders:", res.statusText);
        toast.error("Could not load orders");
        setOrders([]);
        return;
      }

      // ✅ handle empty response safely
      const text = await res.text();
      const data = text ? JSON.parse(text) : [];

      setOrders(data);
    } catch (err) {
      console.error("Fetch orders error:", err);
      toast.error("Server error while loading orders");
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };


  const updateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        toast.success(`Order #${id} marked as ${newStatus}`);
        fetchOrders();
      } else toast.error("Update failed");
    } catch (err) {
      toast.error("Server error");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <AdminGuard>
      <main className="min-h-screen bg-gray-50 py-16 px-8">
        <Toaster position="top-center" />
        <h1 className="text-3xl font-bold mb-8 text-gray-800 text-center">
          Admin Dashboard
        </h1>

        {loading ? (
          <p className="text-gray-500 text-center">Loading orders...</p>
        ) : (
          <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-xl p-6">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-indigo-50">
                  <th className="p-3">Order ID</th>
                  <th className="p-3">User</th>
                  <th className="p-3">Type</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{order.id}</td>
                    <td className="p-3">{order.user?.email}</td>
                    <td className="p-3">{order.type}</td>
                    <td className="p-3 font-medium">{order.status}</td>
                    <td className="p-3 text-right">
                      {order.status !== "Active" && (
                        <button
                          onClick={() => updateStatus(order.id, "Active")}
                          className="bg-green-600 text-white px-4 py-2 rounded-md text-sm hover:bg-green-700 mr-2"
                        >
                          Activate
                        </button>
                      )}
                      {order.status !== "Completed" && (
                        <button
                          onClick={() => updateStatus(order.id, "Completed")}
                          className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm hover:bg-indigo-700"
                        >
                          Complete
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </AdminGuard>
  );
}

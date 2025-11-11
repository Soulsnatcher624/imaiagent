"use client";

import { useState, useEffect } from "react";

export default function DashboardPage() {
  const [orders, setOrders] = useState([
    { id: 1, type: "Blog Automation", status: "Active" },
    { id: 2, type: "Instagram Automation", status: "Pending" },
  ]);

  useEffect(() => {
    // Later we’ll fetch actual orders from Prisma
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 py-16 px-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-800 text-center">
        Your Dashboard
      </h1>

      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-6">
        {orders.length > 0 ? (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-indigo-50">
                <th className="p-3">Order ID</th>
                <th className="p-3">Automation Type</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{order.id}</td>
                  <td className="p-3">{order.type}</td>
                  <td
                    className={`p-3 font-medium ${
                      order.status === "Active"
                        ? "text-green-600"
                        : "text-yellow-600"
                    }`}
                  >
                    {order.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-gray-500 text-center">
            No active automations yet.
          </p>
        )}
      </div>
    </main>
  );
}

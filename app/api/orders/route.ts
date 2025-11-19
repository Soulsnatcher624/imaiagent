// app/api/orders/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

// ===============================
// 📄 Fetch all orders (Admin Dashboard)
// ===============================
export async function GET() {
  try {
    const orders = await prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        user: {
          select: {
            email: true,
            name: true,
          },
        },
      },
    });

    return NextResponse.json(orders ?? []);
  } catch (err: any) {
    console.error("Orders GET error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

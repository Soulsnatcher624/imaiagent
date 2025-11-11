import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import { prisma } from "@/lib/db";

// ===============================
// 📦 Create new order (Razorpay)
// ===============================
export async function POST(req: Request) {
  try {
    const { agentType, amount, userId } = await req.json();

    if (!agentType || !amount) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const rzp = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID!,
      key_secret: process.env.RAZORPAY_KEY_SECRET!,
    });

    const order = await rzp.orders.create({
      amount: Math.round(amount * 100), // convert ₹ → paise
      currency: "INR",
      receipt: `rec_${Date.now()}`,
    });

    // 💾 Store in DB
    const dbOrder = await prisma.order.create({
      data: {
        userId: userId ?? null, // Later: connect this to NextAuth session user
        agentType,
        amount,
        status: "PENDING",
        orderId: order.id,
      },
    });

    return NextResponse.json({ order, dbOrder });
  } catch (e: any) {
    console.error("Razorpay order creation error:", e);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

// ===============================
// 📄 Fetch all orders (Admin Dashboard)
// ===============================
export async function GET() {
  try {
    const orders = await prisma.order.findMany({
      include: { user: true },
      orderBy: { createdAt: "desc" },
    });

    // ✅ Always return valid JSON, even if empty
    return NextResponse.json(orders ?? []);
  } catch (err: any) {
    console.error("Orders GET error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

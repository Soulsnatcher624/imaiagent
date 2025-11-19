import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";
import { prisma } from "@/lib/db";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

// pricing config
const PLANS = {
  starter: 29,
  growth: 199,
  agency: 369,
};

const ANNUAL_DISCOUNT = 0.17;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { planId, billingCycle, agentSlug } = body;

    // --- 1. Validate input ---
    if (!planId || !billingCycle || !PLANS[planId as keyof typeof PLANS]) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
    }

    // --- 2. Get logged-in user (optional) ---
    const session = await getServerSession(authOptions);
    const userId = session?.user?.id || null;

    // --- 3. Calculate final amount ---
    const base = PLANS[planId as keyof typeof PLANS];

    const effectiveMonthly =
      billingCycle === "annual" ? base * (1 - ANNUAL_DISCOUNT) : base;

    const totalPeriods = billingCycle === "annual" ? 12 : 1;

    const amount = Math.round(effectiveMonthly * totalPeriods * 100); // INR paise

    // --- 4. Create Razorpay instance (IMPORTANT: inside function) ---
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID!,
      key_secret: process.env.RAZORPAY_KEY_SECRET!,
    });

    // --- 5. Create Razorpay order ---
    const order = await razorpay.orders.create({
      amount,
      currency: "INR",
      receipt: `iamai-${planId}-${Date.now()}`,
    });

    // --- 6. Save to DB as UNPAID ---
    await prisma.order.create({
      data: {
        userId,
        planId,
        billingCycle,
        agentSlug: agentSlug || null,
        amount,
        orderId: order.id,
        status: "UNPAID",
      },
    });

    // --- 7. Return result ---
    return NextResponse.json({
      success: true,
      orderId: order.id,
    });
  } catch (error) {
    console.error("Checkout API Error:", error);
    return NextResponse.json(
      { error: "Failed to create checkout" },
      { status: 500 }
    );
  }
}

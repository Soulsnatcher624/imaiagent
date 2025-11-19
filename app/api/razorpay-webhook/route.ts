import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET!;
    const bodyString = await req.text();

    // Razorpay signature verification
    const signature = req.headers.get("x-razorpay-signature") || "";
    const expectedSignature = crypto
      .createHmac("sha256", webhookSecret)
      .update(bodyString)
      .digest("hex");

    if (expectedSignature !== signature) {
      return NextResponse.json(
        { error: "Invalid signature" },
        { status: 400 }
      );
    }

    const event = JSON.parse(bodyString);

    // Only respond to successful payment events
    if (event.event === "payment.captured") {
      const payment = event.payload.payment.entity;
      const razorpayOrderId = payment.order_id as string;
      const razorpayPaymentId = payment.id as string;

      // Locate our internal Order entry
      const existingOrder = await prisma.order.findFirst({
        where: { orderId: razorpayOrderId },
      });

      if (!existingOrder) {
        console.error("Order not found for Razorpay order_id:", razorpayOrderId);
        return NextResponse.json({ error: "Order not found" }, { status: 404 });
      }

      // If order is already paid, do not re-update
      if (existingOrder.status === "PAID") {
        return NextResponse.json({ ok: true, message: "Already processed" });
      }

      // Mark order as paid
      await prisma.order.update({
        where: { id: existingOrder.id },
        data: {
          status: "PAID",
          paymentId: razorpayPaymentId,
        },
      });

      console.log("Order marked PAID:", existingOrder.id);
    }

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error("Webhook Error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

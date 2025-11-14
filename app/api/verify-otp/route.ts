import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const { email, token } = await req.json();
    if (!email || !token)
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });

    // Find OTP token from OtpToken table
    const record = await prisma.otpToken.findFirst({
      where: { email, token },
      orderBy: { createdAt: "desc" }
    });

    if (!record)
      return NextResponse.json({ error: "Invalid token" }, { status: 400 });

    if (record.expiresAt < new Date())
      return NextResponse.json({ error: "Token expired" }, { status: 400 });

    // Mark user verified
    await prisma.user.update({
      where: { email },
      data: { emailVerified: new Date() }
    });

    // Cleanup OTP tokens
    await prisma.otpToken.deleteMany({ where: { email } });

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error("VERIFY ERROR:", err);
    return NextResponse.json(
      { error: err.message || "Server error" },
      { status: 500 }
    );
  }
}

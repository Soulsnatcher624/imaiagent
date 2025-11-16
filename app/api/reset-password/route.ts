import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const { email, otp, password } = await req.json();

    const tokenRecord = await prisma.otpToken.findFirst({
      where: { email, token: otp },
    });

    if (!tokenRecord) {
      return NextResponse.json({ error: "Invalid OTP" }, { status: 400 });
    }

    if (tokenRecord.expiresAt < new Date()) {
      return NextResponse.json({ error: "OTP expired" }, { status: 400 });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    await prisma.user.update({
      where: { email },
      data: { passwordHash },
    });

    await prisma.otpToken.delete({ where: { id: tokenRecord.id } });

    return NextResponse.json({ success: true });
  } catch (e) {
    console.log(e);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}

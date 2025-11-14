import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import bcrypt from "bcrypt";
import { sendVerificationEmail } from "@/lib/email";
import { genOtp } from "@/lib/otp";

export async function POST(req: Request) {
  try {
    const { firstName, lastName, email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email & Password required" },
        { status: 400 }
      );
    }

    // check existing user
    const existing = await prisma.user.findUnique({
      where: { email },
    });

    if (existing) {
      return NextResponse.json(
        { error: "Email already registered" },
        { status: 400 }
      );
    }

    // hash password
    const hash = await bcrypt.hash(password, 10);

    // create user
    await prisma.user.create({
      data: {
        name: `${firstName ?? ""} ${lastName ?? ""}`.trim(),
        email,
        passwordHash: hash,
        role: "USER",
      },
    });

    // generate OTP
    const otp = genOtp();

    await prisma.otpToken.create({
      data: {
        email,
        token: otp,
        expiresAt: new Date(Date.now() + 15 * 60 * 1000), // 15 minutes
      },
    });

    // send email
    await sendVerificationEmail(email, otp);

    console.log("OTP sent to:", email);

    // final success response — IMPORTANT
    return NextResponse.json(
      { success: true, email },
      { status: 200 }
    );

  } catch (err) {
    console.error("REGISTER ERROR:", err);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}

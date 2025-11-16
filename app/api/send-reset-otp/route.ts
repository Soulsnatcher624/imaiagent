import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return NextResponse.json({ error: "Email not found" }, { status: 400 });
    }

    // Create a 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Delete old OTPs for this email
    await prisma.otpToken.deleteMany({ where: { email } });

    // Insert new OTP
    await prisma.otpToken.create({
      data: {
        email,
        token: otp,
        expiresAt: new Date(Date.now() + 10 * 60 * 1000), // expires in 10 min
      },
    });

    // Hostinger SMTP Transport
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_SERVER_HOST,   // smtp.hostinger.com
      port: Number(process.env.EMAIL_SERVER_PORT), // 465
      secure: true, 
      auth: {
        user: process.env.EMAIL_SERVER_USER, 
        pass: process.env.EMAIL_SERVER_PASS, 
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_FROM,      // "IamAIgent <hello@timesofviral.com>"
      to: email,
      subject: "Reset Your Password",
      text: `Your password reset OTP is: ${otp}`,
    });

    return NextResponse.json({ success: true });

  } catch (e) {
    console.error("SEND RESET OTP ERROR:", e);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}

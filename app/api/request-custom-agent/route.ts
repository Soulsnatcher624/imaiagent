// app/api/request-custom-agent/route.ts
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      fullName,
      email,
      company,
      website,
      agentType,
      timeline,
      monthlyVolume,
      budget,
      projectDescription,
      currentTools,
    } = body;

    if (!fullName || !email || !agentType || !timeline || !projectDescription) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpPort = Number(process.env.SMTP_PORT || 587);
    const toEmail =
      process.env.REQUESTS_EMAIL || process.env.SMTP_USER || email;

    // If SMTP is not configured, just log and pretend success
    if (!smtpHost || !smtpUser || !smtpPass) {
      console.warn(
        "[request-custom-agent] SMTP not configured. Incoming payload:",
        body
      );
      return NextResponse.json({ ok: true });
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const text = `
New custom agent request from IamAIgent website

Contact
-------
Name: ${fullName}
Email: ${email}
Company: ${company || "-"}
Website / main channel: ${website || "-"}

Project
-------
Agent type: ${agentType}
Timeline: ${timeline}
Estimated monthly volume: ${monthlyVolume || "-"}
Budget: ${budget || "-"}

Description
-----------
${projectDescription}

Current tools
-------------
${currentTools || "-"}

Sent at: ${new Date().toISOString()}
`;

    await transporter.sendMail({
      from: `"IamAIgent Website" <${smtpUser}>`,
      to: toEmail,
      replyTo: email,
      subject: `New custom agent request from ${fullName}`,
      text,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Error in /api/request-custom-agent:", err);
    return NextResponse.json(
      { error: "Failed to send request" },
      { status: 500 }
    );
  }
}

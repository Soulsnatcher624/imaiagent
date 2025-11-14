// lib/mail.ts
import nodemailer from "nodemailer";

export async function sendVerificationEmail(to: string, token: string) {
  const host = process.env.EMAIL_SERVER_HOST;
  const port = Number(process.env.EMAIL_SERVER_PORT || 587);
  const user = process.env.EMAIL_SERVER_USER;
  const pass = process.env.EMAIL_SERVER_PASS;
  const from = process.env.EMAIL_FROM || `IamAIgent <no-reply@localhost>`;

  if (host && user && pass) {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465, // true for 465, false for other ports
      auth: {
        user,
        pass,
      },
    });

    const verifyUrl = `${process.env.NEXTAUTH_URL}/verify?token=${encodeURIComponent(token)}&email=${encodeURIComponent(to)}`;

    await transporter.sendMail({
      from,
      to,
      subject: "Verify your IamAIgent account",
      text: `Your verification code: ${token}\nOr click: ${verifyUrl}`,
      html: `<p>Your verification code: <strong>${token}</strong></p><p>Or click: <a href="${verifyUrl}">Verify your account</a></p>`,
    });

    return { sent: true };
  } else {
    // fallback for dev: print token so you can copy-paste it
    console.log(`[DEV EMAIL] sendVerificationEmail -> to=${to} token=${token}`);
    return { sent: false, devToken: token };
  }
}

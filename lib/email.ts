import nodemailer from "nodemailer";

export async function sendVerificationEmail(email: string, otp: string) {
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_SERVER_HOST,
    port: Number(process.env.EMAIL_SERVER_PORT),
    secure: true,
    auth: {
      user: process.env.EMAIL_SERVER_USER,
      pass: process.env.EMAIL_SERVER_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: email,
      subject: "Your IamAIgent Verification Code",
      html: `
        <div style="font-family: Arial; padding: 20px;">
          <h2>🔐 Verify your email</h2>
          <p>Your verification code is:</p>
          <h1 style="color:#4f46e5">${otp}</h1>
          <p>This code expires in 15 minutes.</p>
        </div>
      `,
    });

    console.log("EMAIL SENT SUCCESSFULLY TO:", email);
  } catch (err) {
    console.error("EMAIL SEND ERROR:", err);
    throw new Error("Email send failed");
  }
}

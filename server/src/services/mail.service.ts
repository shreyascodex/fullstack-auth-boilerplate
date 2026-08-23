import nodemailer from "nodemailer";

const smtpHost = process.env.SMTP_HOST;
const smtpPort = Number(process.env.SMTP_PORT || 587);
const smtpUser = process.env.SMTP_USER;
const smtpPassword = process.env.SMTP_PASSWORD;
const mailFrom = process.env.MAIL_FROM || smtpUser;

const transporter =
  smtpHost && smtpUser && smtpPassword
    ? nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPassword,
        },
      })
    : null;

export const sendAuthCode = async (
  recipient: string,
  code: string,
  purpose: "verification" | "password reset"
) => {
  if (!transporter || !mailFrom) {
    throw new Error(
      "Email delivery is not configured. Set SMTP_HOST, SMTP_USER, SMTP_PASSWORD, and MAIL_FROM."
    );
  }

  await transporter.sendMail({
    from: mailFrom,
    to: recipient,
    subject: purpose === "verification" ? "Verify your email" : "Password reset code",
    text: `Your ${purpose} code is ${code}. It expires in 10 minutes.`,
    html: `<p>Your ${purpose} code is <strong>${code}</strong>.</p><p>It expires in 10 minutes.</p>`,
  });
};

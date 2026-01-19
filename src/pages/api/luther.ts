
import nodemailer from "nodemailer";

export default async function handler(req, res) {
  const { summary } = req.body;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: "Luther Concierge",
    to: "malikatiff@gmail.com",
    subject: "New Limo / Concierge Request",
    html: `<pre>${summary}</pre>`,
  });

  res.status(200).json({ ok: true });
}

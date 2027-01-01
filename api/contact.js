import nodemailer from "nodemailer";

const emailPattern = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: "Invalid request body." });
    }
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return res.status(400).json({ error: "Invalid request body." });
  }

  const { name: rawName, email: rawEmail, message: rawMessage } = body;
  if ([rawName, rawEmail, rawMessage].some((value) => typeof value !== "string")) {
    return res.status(400).json({ error: "All fields required." });
  }

  const name = rawName.trim();
  const email = rawEmail.trim();
  const message = rawMessage.trim();
  if (
    !name || name.length > 120 || /[\r\n]/.test(name) ||
    email.length > 254 || !emailPattern.test(email) ||
    !message || message.length > 5000
  ) {
    return res.status(400).json({ error: "Enter a valid name, email and message (up to 5,000 characters)." });
  }

  // Preview and local runs must never send real enquiries, even when
  // credentials have been inherited from the project.
  const isProduction = process.env.VERCEL_ENV === "production";
  const user = isProduction ? process.env.GMAIL_USER : "preview@example.invalid";
  const recipient = isProduction ? "Anusha.ganapathy@rashri-hr.com" : user;
  const password = process.env.GMAIL_PASSWORD;
  if (isProduction && (!user || !password)) {
    console.error("Contact mail configuration is missing.");
    return res.status(503).json({ error: "Contact service temporarily unavailable." });
  }

  try {
    const transporter = nodemailer.createTransport(
      isProduction
        ? { service: "gmail", auth: { user, pass: password }, connectionTimeout: 10000, socketTimeout: 20000 }
        : { jsonTransport: true }
    );
    const result = await transporter.sendMail({
      from: user,
      to: recipient,
      replyTo: email,
      subject: `New Contact Form Submission from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nMessage:\n${message}`,
    });
    if (isProduction && (!Array.isArray(result.accepted) || result.accepted.length === 0)) {
      throw new Error("Mail was not accepted.");
    }
    return res.status(200).json({
      message: isProduction
        ? "Message sent successfully!"
        : "Preview only: message validated. No email was sent.",
    });
  } catch {
    console.error("Contact email delivery failed.");
    return res.status(502).json({ error: "Failed to send message. Please try again later." });
  }
}

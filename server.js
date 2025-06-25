import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config(); // Enables .env usage

const app = express();

// ✅ 1️⃣ CORS
app.use(cors({ origin: 'http://localhost:5173' }));

// ✅ 2️⃣ JSON parsing
app.use(express.json());

// ✅ 3️⃣ Route
app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).send({ error: "All fields required" });
  }

  try {
    // ✅ 4️⃣ Configure nodemailer
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,      // your gmail address
        pass: process.env.GMAIL_PASSWORD,  // your app password
      },
    });

    // ✅ 5️⃣ Email options
    const mailOptions = {
      from: email,
      to: process.env.GMAIL_USER,
      subject: `New Contact Form Submission from ${name}`,
      text: `
        Name: ${name}
        Email: ${email}
        Message:
        ${message}
      `,
    };

    // ✅ 6️⃣ Send the email
    await transporter.sendMail(mailOptions);

    res.json({ message: "✅ Message sent successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).send({ error: "❌ Failed to send message" });
  }
});

// ✅ 7️⃣ Listen
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});

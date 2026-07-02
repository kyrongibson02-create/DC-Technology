const express = require('express');
const nodemailer = require('nodemailer');
const router = express.Router();

// Basic email format check - keeps validation dependency-free
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Configure transporter from environment variables. If they aren't set,
// submissions are simply logged to the console instead of emailed -
// convenient for local development without a real mail account.
const isMailConfigured = Boolean(
  process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS
);

const transporter = isMailConfigured
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })
  : null;

router.post('/', async (req, res) => {
  const { name, email, phone, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      error: 'Name, email, and message are required.',
    });
  }

  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({
      success: false,
      error: 'Please provide a valid email address.',
    });
  }

  const submission = {
    name: String(name).trim(),
    email: String(email).trim(),
    phone: phone ? String(phone).trim() : 'Not provided',
    message: String(message).trim(),
    receivedAt: new Date().toISOString(),
  };

  try {
    if (transporter) {
      await transporter.sendMail({
        from: process.env.SMTP_USER,
        to: process.env.CONTACT_RECEIVER || process.env.SMTP_USER,
        subject: `New website inquiry from ${submission.name}`,
        text: `Name: ${submission.name}\nEmail: ${submission.email}\nPhone: ${submission.phone}\n\nMessage:\n${submission.message}`,
      });
    } else {
      console.log('New contact form submission (email not configured):', submission);
    }

    return res.status(200).json({
      success: true,
      message: 'Thank you! Your message has been received. We will get back to you soon.',
    });
  } catch (err) {
    console.error('Error sending contact form email:', err);
    return res.status(500).json({
      success: false,
      error: 'Something went wrong while sending your message. Please try again later.',
    });
  }
});

module.exports = router;

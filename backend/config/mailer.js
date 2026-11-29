const nodemailer = require('nodemailer');

async function createMailer() {
  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE === 'true'
    : port === 465;
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER || process.env.EMAIL_USER,
      pass: process.env.SMTP_PASS || process.env.EMAIL_PASS,
    },
  });

  if (process.env.NODE_ENV !== 'test') {
    await transporter.verify();
    console.log(`Mailer connected via ${secure ? 'SSL' : 'STARTTLS'} (${port}).`);
  }

  return transporter;
}

module.exports = { createMailer };

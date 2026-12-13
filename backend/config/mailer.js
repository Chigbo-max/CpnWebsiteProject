const nodemailer = require('nodemailer');

async function createMailer() {
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER?.trim(),
      pass: process.env.EMAIL_PASS?.replace(/\s+/g, ''),
    },
  });

  if (process.env.NODE_ENV !== 'test') {
    await transporter.verify();
    console.log('Mailer connected to Gmail via STARTTLS (587).');
  }

  return transporter;
}

module.exports = { createMailer };

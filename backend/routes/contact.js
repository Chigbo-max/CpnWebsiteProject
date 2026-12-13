const express = require('express');
const router = express.Router();
const { ContactServiceImpl } = require('../services/ContactService');
const { createMailer } = require('../config/mailer');
const { subscribeToMailerLite } = require('../services/MailerLiteService');
const { clearCache } = require('../utils/redisHelper');
const contactService = new ContactServiceImpl();
let mailerPromise;

function getMailer() {
  if (!mailerPromise) {
    mailerPromise = createMailer().catch((error) => {
      mailerPromise = null;
      throw error;
    });
  }
  return mailerPromise;
}

async function updateLocalSubscriber({ email, name }, req) {
  const subscriber = await contactService.subscribeToNewsletter({ email, name });
  await clearCache('subscribers:list');
  const broadcast = req.app.get('broadcastDashboardUpdate');
  if (broadcast) broadcast({ entity: 'subscriber', action: 'create' });
  return subscriber;
}

// Submit contact form
router.post('/submit', async (req, res) => {
  const { name, email, message, subscribeToNewsletter = false } = req.body;

  try {
    const inquiry = await contactService.submitContactForm({ name, email, message });
    const mailer = await getMailer();
    const recipient = process.env.EMAIL_USER;

    if (!recipient) {
      throw new Error('Support email is not configured');
    }

    await mailer.sendMail({
       from: `CPN Website Support <${recipient}>`,
      to: recipient,
      replyTo: email,
      subject: `Support Request from ${name || email}`,
      text: message,
    });

    let newsletterSubscription = 'not_requested';
    if (subscribeToNewsletter === true) {
      try {
        await subscribeToMailerLite({ email, name });
        newsletterSubscription = 'subscribed';
      } catch (error) {
        console.error('MailerLite subscription failed:', error.response?.data || error.message);
        newsletterSubscription = 'failed';
      }

      if (newsletterSubscription === 'subscribed') {
        try {
          await updateLocalSubscriber({ email, name }, req);
        } catch (error) {
          console.error('Failed to sync newsletter subscriber locally:', error.message);
        }
      }
    }

    res.status(201).json({
      message: 'Contact form submitted successfully',
      inquiry,
      newsletterSubscription,
    });
  } catch (error) {
    console.error('Error submitting contact form:', error);
    const status = error.message === 'All fields are required' ? 400 : 500;
    res.status(status).json({
      message: 'Could not process your request.',
      details: error.message || 'Unknown contact submission error',
    });
  }
});

// Subscribe to newsletter
router.post('/subscribe', async (req, res) => {
  const { email, name } = req.body;
  if (!email) {
    return res.status(400).json({ message: 'Email is required' });
  }

  try {
    const result = await subscribeToMailerLite({ email, name });
    let subscriber;
    try {
      subscriber = await updateLocalSubscriber({ email, name }, req);
    } catch (error) {
      console.error('Failed to sync newsletter subscriber locally:', error.message);
    }
    res.status(201).json({
      message: 'Successfully subscribed to newsletter',
      subscriber,
      data: result.data,
    });
  } catch (error) {
    const details = error.response?.data || error.message || 'Unknown subscription error';
    console.error('Error subscribing to newsletter:', {
      status: error.response?.status,
      details,
    });
    res.status(502).json({
      message: 'Failed to subscribe. Please try again.',
      details,
    });
  }
});

module.exports = router; 
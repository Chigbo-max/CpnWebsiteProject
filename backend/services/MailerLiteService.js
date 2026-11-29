const MailerLite = require('@mailerlite/mailerlite-nodejs').default;

let mailerliteClient;

function getMailerLiteClient() {
  if (!process.env.MAILERLITE_API_KEY) {
    throw new Error('MailerLite is not configured');
  }

  if (!mailerliteClient) {
    mailerliteClient = new MailerLite({ api_key: process.env.MAILERLITE_API_KEY });
  }

  return mailerliteClient;
}

async function subscribeToMailerLite({ email, name }) {
  const groups = process.env.MAILERLITE_GROUP_ID
    ? [process.env.MAILERLITE_GROUP_ID]
    : [];

  return getMailerLiteClient().subscribers.createOrUpdate({
    email: email.trim().toLowerCase(),
    fields: { name: name || '' },
    groups,
    status: 'active',
  });
}

module.exports = { subscribeToMailerLite };
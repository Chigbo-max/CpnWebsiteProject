const ContactInquiry = require('../models/ContactInquiry');
const Subscriber = require('../models/Subscriber');

// IContactService interface
class IContactService {
  submitContactForm(data) { throw new Error('Not implemented'); }
  subscribeToNewsletter(data) { throw new Error('Not implemented'); }
}

// ContactServiceImpl implements IContactService
class ContactServiceImpl extends IContactService {
  constructor() {
    super();
  }

  async submitContactForm({ name, email, message }) {
    if (!name || !email || !message) {
      throw new Error('All fields are required');
    }

    const inquiry = new ContactInquiry({
      name,
      email,
      message
    });

    return await inquiry.save();
  }

  async subscribeToNewsletter({ email, name }) {
    if (!email) {
      throw new Error('Email is required');
    }

    return Subscriber.findOneAndUpdate(
      { email: email.trim().toLowerCase() },
      { $set: { name: name || '' }, $setOnInsert: { email: email.trim().toLowerCase() } },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );
  }
}

module.exports = { IContactService, ContactServiceImpl };

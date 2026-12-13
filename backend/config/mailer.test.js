jest.mock('nodemailer', () => ({
  createTransport: jest.fn(() => ({ verify: jest.fn() })),
}));

const nodemailer = require('nodemailer');
const { createMailer } = require('./mailer');

describe('createMailer', () => {
  it('uses Gmail SMTP with EMAIL_USER and EMAIL_PASS', async () => {
    process.env.NODE_ENV = 'test';
    process.env.EMAIL_USER = ' support@example.com ';
    process.env.EMAIL_PASS = 'abcd efgh ijkl mnop';

    await createMailer();

    expect(nodemailer.createTransport).toHaveBeenCalledWith({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: 'support@example.com',
        pass: 'abcdefghijklmnop',
      },
    });
  });
});

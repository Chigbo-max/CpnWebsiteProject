const mockSubmitContactForm = jest.fn();
const mockSubscribeToNewsletter = jest.fn();
const mockSendMail = jest.fn();

jest.mock('../services/ContactService', () => ({
  ContactServiceImpl: jest.fn().mockImplementation(() => ({
    submitContactForm: mockSubmitContactForm,
    subscribeToNewsletter: mockSubscribeToNewsletter,
  })),
}));
jest.mock('../config/mailer', () => ({ createMailer: jest.fn() }));
jest.mock('../services/MailerLiteService', () => ({
  subscribeToMailerLite: jest.fn(),
}));

const request = require('supertest');
const { app } = require('../server');
const { createMailer } = require('../config/mailer');
const { subscribeToMailerLite } = require('../services/MailerLiteService');

describe('Contact API', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockSubmitContactForm.mockResolvedValue({ id: 'inquiry-1' });
    mockSubscribeToNewsletter.mockResolvedValue({ id: 'subscriber-1' });
    mockSendMail.mockResolvedValue({});
    createMailer.mockResolvedValue({ sendMail: mockSendMail });
    subscribeToMailerLite.mockResolvedValue({ data: { id: 'mailer-1' } });
    process.env.EMAIL_USER = 'support@example.com';
  });

  afterAll(() => {
    delete process.env.EMAIL_USER;
  });

  it('subscribes visitors through MailerLite and keeps a local admin record', async () => {
    const response = await request(app)
      .post('/api/contact/subscribe')
      .send({ name: 'Taylor Visitor', email: 'taylor@example.com' });

    expect(response.statusCode).toBe(201);
    expect(subscribeToMailerLite).toHaveBeenCalledWith({
      name: 'Taylor Visitor',
      email: 'taylor@example.com',
    });
    expect(mockSubscribeToNewsletter).toHaveBeenCalledWith({
      name: 'Taylor Visitor',
      email: 'taylor@example.com',
    });
  });

  it('returns MailerLite response details when subscription fails', async () => {
    const mailerLiteResponse = {
      message: 'Invalid API key',
      errors: { api_key: ['The API key is invalid.'] },
    };
    const error = new Error('Request failed with status code 401');
    error.response = { status: 401, data: mailerLiteResponse };
    subscribeToMailerLite.mockRejectedValueOnce(error);

    const response = await request(app)
      .post('/api/contact/subscribe')
      .send({ email: 'taylor@example.com' });

    expect(response.statusCode).toBe(502);
    expect(response.body).toEqual({
      message: 'Failed to subscribe. Please try again.',
      details: mailerLiteResponse,
    });
  });

  it('returns the error message when the subscription request has no provider response', async () => {
    subscribeToMailerLite.mockRejectedValueOnce(new Error('MailerLite is not configured'));

    const response = await request(app)
      .post('/api/contact/subscribe')
      .send({ email: 'taylor@example.com' });

    expect(response.statusCode).toBe(502);
    expect(response.body.details).toBe('MailerLite is not configured');
  });

  it('sends support requests to the configured inbox without subscribing by default', async () => {
    const response = await request(app)
      .post('/api/contact/submit')
      .send({
        name: 'Taylor Visitor',
        email: 'taylor@example.com',
        message: 'Please help me.',
      });

    expect(response.statusCode).toBe(201);
    expect(mockSendMail).toHaveBeenCalledWith(expect.objectContaining({
      from: 'CPN Website Support <support@example.com>',
      to: 'support@example.com',
      replyTo: 'taylor@example.com',
      subject: 'Support Request from Taylor Visitor',
      text: 'Please help me.',
    }));
    expect(subscribeToMailerLite).not.toHaveBeenCalled();
  });

  it('sends from and to EMAIL_USER and replies to the visitor', async () => {
    process.env.EMAIL_USER = 'mailer-account@example.com';

    const response = await request(app)
      .post('/api/contact/submit')
      .send({
        name: 'Taylor Visitor',
        email: 'taylor@example.com',
        message: 'Please help me.',
      });

    expect(response.statusCode).toBe(201);
    expect(mockSendMail).toHaveBeenCalledWith(expect.objectContaining({
      from: 'CPN Website Support <mailer-account@example.com>',
      to: 'mailer-account@example.com',
      replyTo: 'taylor@example.com',
    }));
  });

  it('reports a clear error when EMAIL_USER is not configured', async () => {
    delete process.env.EMAIL_USER;

    const response = await request(app)
      .post('/api/contact/submit')
      .send({
        name: 'Taylor Visitor',
        email: 'taylor@example.com',
        message: 'Please help me.',
      });

    expect(response.statusCode).toBe(500);
    expect(response.body.details).toBe('Support email is not configured');
    expect(mockSendMail).not.toHaveBeenCalled();
  });

  it('returns the failure message when contact submission fails', async () => {
    mockSubmitContactForm.mockRejectedValueOnce(new Error('Database unavailable'));

    const response = await request(app)
      .post('/api/contact/submit')
      .send({
        name: 'Taylor Visitor',
        email: 'taylor@example.com',
        message: 'Please help me.',
      });

    expect(response.statusCode).toBe(500);
    expect(response.body.details).toBe('Database unavailable');
  });

  it('subscribes support request senders only when they opt in', async () => {
    const response = await request(app)
      .post('/api/contact/submit')
      .send({
        name: 'Taylor Visitor',
        email: 'taylor@example.com',
        message: 'Please help me.',
        subscribeToNewsletter: true,
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.newsletterSubscription).toBe('subscribed');
    expect(subscribeToMailerLite).toHaveBeenCalledWith({
      name: 'Taylor Visitor',
      email: 'taylor@example.com',
    });
  });

  it('reports newsletter failure separately after the support message is sent', async () => {
    subscribeToMailerLite.mockRejectedValueOnce(new Error('MailerLite unavailable'));

    const response = await request(app)
      .post('/api/contact/submit')
      .send({
        name: 'Taylor Visitor',
        email: 'taylor@example.com',
        message: 'Please help me.',
        subscribeToNewsletter: true,
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.newsletterSubscription).toBe('failed');
    expect(mockSendMail).toHaveBeenCalled();
    expect(mockSubscribeToNewsletter).not.toHaveBeenCalled();
  });
});
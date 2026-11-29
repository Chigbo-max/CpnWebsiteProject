import { useState } from 'react';
import { useSubscribeNewsletterMutation } from '../../features/newsletter/newsletterApi';

function HomeNewsletterSignup() {
  const [subscribe, { isLoading }] = useSubscribeNewsletterMutation();
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '' });
  const [status, setStatus] = useState('idle');

  const handleChange = (event) => {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
    setStatus('idle');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('idle');
    try {
      await subscribe({
        name: `${formData.firstName.trim()} ${formData.lastName.trim()}`.trim(),
        email: formData.email.trim(),
      }).unwrap();
      setStatus('success');
      setFormData({ firstName: '', lastName: '', email: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="newsletter-signup" className="w-full scroll-mt-24 bg-accent-100 px-4 py-16 sm:px-6 lg:py-20" aria-labelledby="newsletter-title">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase text-primary-800">Stay Connected</p>
          <h2 id="newsletter-title" className="mb-4 text-3xl font-black leading-tight text-primary-900 sm:text-4xl">
            Stay Connected with CPN
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-gray-800">
            Receive updates from CPN, including new resources, podcast conversations, upcoming events and other news from the community.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2" aria-describedby="newsletter-privacy newsletter-status">
          <div>
            <label htmlFor="newsletter-first-name" className="mb-1 block text-sm font-semibold text-primary-900">First name</label>
            <input id="newsletter-first-name" name="firstName" autoComplete="given-name" required value={formData.firstName} onChange={handleChange} className="min-h-12 w-full rounded-md border border-gray-400 bg-white px-3 text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-800" />
          </div>
          <div>
            <label htmlFor="newsletter-last-name" className="mb-1 block text-sm font-semibold text-primary-900">Last name</label>
            <input id="newsletter-last-name" name="lastName" autoComplete="family-name" required value={formData.lastName} onChange={handleChange} className="min-h-12 w-full rounded-md border border-gray-400 bg-white px-3 text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-800" />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="newsletter-email" className="mb-1 block text-sm font-semibold text-primary-900">Email address</label>
            <input id="newsletter-email" name="email" type="email" autoComplete="email" required value={formData.email} onChange={handleChange} className="min-h-12 w-full rounded-md border border-gray-400 bg-white px-3 text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-800" />
          </div>
          <button type="submit" disabled={isLoading} className="min-h-12 rounded-md bg-primary-900 px-6 py-3 font-semibold text-white hover:bg-primary-800 disabled:cursor-wait disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-900 sm:col-span-2 sm:justify-self-start">
            {isLoading ? 'Subscribing…' : 'Subscribe'}
          </button>
          <p id="newsletter-privacy" className="text-sm leading-relaxed text-gray-700 sm:col-span-2">
            By subscribing, you agree to receive communications from CPN. You can unsubscribe at any time. See our <a className="font-semibold underline focus-visible:outline focus-visible:outline-2" href="/privacy">Privacy Policy</a> for details.
          </p>
          <p id="newsletter-status" className="min-h-6 text-sm font-semibold sm:col-span-2" aria-live="polite" role={status === 'error' ? 'alert' : 'status'}>
            {status === 'success' ? 'Thank you for subscribing. You are now connected with CPN.' : ''}
            {status === 'error' ? 'We could not complete your subscription. Please check your details or try again.' : ''}
          </p>
        </form>
      </div>
    </section>
  );
}

export default HomeNewsletterSignup;

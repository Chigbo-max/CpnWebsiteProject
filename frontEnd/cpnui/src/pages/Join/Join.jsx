import { Link } from 'react-router-dom';
import { ArrowDown } from 'lucide-react';
import usePageMeta from '../../helpers/usePageMeta';

const joinFormUrl = import.meta.env.VITE_JOIN_FORM_URL;
const joinFormEmbedUrl = import.meta.env.VITE_JOIN_FORM_EMBED_URL;

const benefits = [
  ['Connect With Other Professionals', 'Engage with Christian professionals and learn from different workplace experiences.'],
  ['Access Resources', 'Discover podcast conversations, articles, videos and other resources about faith and professional life.'],
  ['Participate in Activities', 'Find relevant gatherings, events and other community opportunities.'],
  ['Contribute What You Know', 'Share your experience, expertise and perspective with the wider network.'],
];

function Join() {
  usePageMeta({
    title: 'Join CPN | Christian Professionals Network',
    description: 'Join Christian Professionals Network to connect with Christian professionals and explore resources, conversations and opportunities around faith and work.',
  });
  return (
    <main className="w-full pt-20 lg:pt-24">
      <section className="bg-primary-900 px-6 py-20 text-white sm:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-sm font-semibold uppercase text-accent-300">Join CPN</p>
          <h1 className="max-w-3xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">Be Part of the Conversation</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-200 sm:text-xl">
            Are you a Christian professional thinking about how your faith shapes the way you work, lead and relate with others? Connect with CPN, meet others asking similar questions and discover opportunities to learn, contribute and engage with faith and work.
          </p>
          <a href="#join-form" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-md bg-accent-400 px-6 py-3 font-bold text-primary-900 hover:bg-accent-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            Join the CPN Community <ArrowDown aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-3xl font-black text-primary-900 sm:text-4xl">A Network for Christian Professionals</h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-gray-700">
            <p>CPN is for Christian professionals and leaders who want to work excellently, lead courageously and influence intentionally, bringing the character and values of Christ into every industry, profession and sphere of influence they occupy.</p>
            <p>Whether you are building your career, leading a team, running a business or bringing your expertise to your field, CPN offers a platform to connect with others and engage with questions relevant to faith, work and leadership.</p>
            <p>You do not need to have all the answers. An interest in learning, participating and considering how faith informs professional life is a good place to begin.</p>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 px-6 py-16 sm:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 text-3xl font-black text-primary-900 sm:text-4xl">Ways to Connect and Grow</h2>
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {benefits.map(([title, description]) => (
              <article key={title} className="border-t-2 border-accent-500 pt-5">
                <h3 className="mb-2 text-xl font-bold text-primary-900">{title}</h3>
                <p className="leading-relaxed text-gray-700">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 text-3xl font-black text-primary-900 sm:text-4xl">Getting Started Is Simple</h2>
          <ol className="grid gap-8 md:grid-cols-2">
            <li className="border-l-4 border-accent-500 pl-5">
              <h3 className="text-xl font-bold text-primary-900">Step 1: Tell Us About Yourself</h3>
              <p className="mt-2 leading-relaxed text-gray-700">Complete the joining form with the information requested.</p>
            </li>
            <li className="border-l-4 border-accent-500 pl-5">
              <h3 className="text-xl font-bold text-primary-900">Step 2: Take Your Next Step</h3>
              <p className="mt-2 leading-relaxed text-gray-700">Follow the instructions provided to access the relevant community channels or participation opportunities.</p>
            </li>
          </ol>
        </div>
      </section>

      <section id="join-form" className="scroll-mt-24 bg-accent-100 px-6 py-16 sm:px-10 lg:py-20" aria-labelledby="join-form-title">
        <div className="mx-auto max-w-4xl">
          <h2 id="join-form-title" className="text-3xl font-black text-primary-900 sm:text-4xl">Join the CPN Community</h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-gray-800">We would love to know a little about you. Complete the form below to express your interest in joining CPN and connecting with other Christian professionals.</p>
          <p className="mt-3 text-sm text-gray-700">The form will request your name, email, country, profession, participation interest and privacy acknowledgement. Newsletter consent is optional.</p>
          <div className="mt-8">
            {joinFormEmbedUrl ? (
              <iframe title="CPN community joining form" src={joinFormEmbedUrl} className="h-[760px] w-full border-0 bg-white" loading="lazy" />
            ) : joinFormUrl ? (
              <a href={joinFormUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-md bg-primary-900 px-6 py-3 font-semibold text-white hover:bg-primary-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-900">Open the CPN joining form</a>
            ) : (
              <p className="border-l-4 border-primary-800 bg-white px-5 py-4 font-medium text-gray-800">The approved CPN joining form will be available here soon.</p>
            )}
          </div>
          <p className="mt-5 text-sm text-gray-700">Please review the <Link to="/privacy" className="font-semibold underline">Privacy Policy</Link> before submitting the form.</p>
        </div>
      </section>
    </main>
  );
}

export default Join;

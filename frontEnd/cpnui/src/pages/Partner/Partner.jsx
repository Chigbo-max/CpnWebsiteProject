import { Link } from 'react-router-dom';
import { ArrowDown } from 'lucide-react';
import usePageMeta from '../../helpers/usePageMeta';

const partnerFormUrl = import.meta.env.VITE_PARTNER_FORM_URL;
const partnerFormEmbedUrl = import.meta.env.VITE_PARTNER_FORM_EMBED_URL;

const collaborationAreas = [
  ['Content and Knowledge Sharing', 'Collaborate on podcasts, conversations, articles, interviews or resources relevant to faith, work and professional life.'],
  ['Events and Gatherings', 'Explore opportunities to contribute to or co-host conversations, learning sessions, conferences or community gatherings.'],
  ['Learning and Professional Development', 'Discuss opportunities to contribute expertise, facilitate learning or develop resources for Christian professionals.'],
  ['Community and Network Engagement', 'Connect relevant professional communities and create opportunities for shared learning and participation.'],
  ['Other Strategic Collaborations', 'Discuss other areas of mutual interest that align with CPN’s purpose and current priorities.'],
];

function Partner() {
  usePageMeta({
    title: 'Partner With CPN | Christian Professionals Network',
    description: 'Explore partnership and collaboration opportunities with Christian Professionals Network, connecting Christian professionals around faith, work and leadership.',
  });
  return (
    <main className="w-full pt-20 lg:pt-24">
      <section className="bg-primary-900 px-6 py-20 text-white sm:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-sm font-semibold uppercase text-accent-300">Partner with CPN</p>
          <h1 className="max-w-3xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">Let&apos;s Make Room for Faith at Work</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-200 sm:text-xl">
            CPN brings Christian professionals together to consider how faith shapes work, leadership and influence in the marketplace. We welcome conversations with organisations and individuals who share an interest in this work and want to explore opportunities to collaborate.
          </p>
          <a href="#partner-form" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-md bg-accent-400 px-6 py-3 font-bold text-primary-900 hover:bg-accent-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            Start a Conversation <ArrowDown aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 className="text-3xl font-black text-primary-900 sm:text-4xl">Working Towards a Shared Purpose</h2>
          <div className="space-y-5 text-lg leading-relaxed text-gray-700">
            <p>Christian professionals encounter questions about integrity, leadership, service and faith throughout their working lives.</p>
            <p>CPN creates opportunities to engage with these questions through conversations, resources, community and learning initiatives.</p>
            <p>We recognise that organisations and individuals bring different experiences, expertise and relationships to this work. Where our interests align, collaboration can create opportunities to serve Christian professionals more effectively.</p>
            <p>We welcome conversations about what working together could look like.</p>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 px-6 py-16 sm:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 text-3xl font-black text-primary-900 sm:text-4xl">Potential Areas of Collaboration</h2>
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {collaborationAreas.map(([title, description]) => (
              <article key={title} className="border-t-2 border-accent-500 pt-5">
                <h3 className="mb-2 text-xl font-bold text-primary-900">{title}</h3>
                <p className="leading-relaxed text-gray-700">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="partner-form" className="scroll-mt-24 px-6 py-16 sm:px-10 lg:py-20" aria-labelledby="partner-form-title">
        <div className="mx-auto max-w-4xl">
          <h2 id="partner-form-title" className="text-3xl font-black text-primary-900 sm:text-4xl">Tell Us What You Have in Mind</h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-gray-700">If you would like to explore working with CPN, share a few details and tell us what you would like to discuss.</p>
          <p className="mt-3 text-sm text-gray-600">The enquiry form will request your name, organisation, role, email, organisation type, collaboration interests, proposal details and privacy acknowledgement.</p>
          <div className="mt-8">
            {partnerFormEmbedUrl ? (
              <iframe title="CPN partnership enquiry form" src={partnerFormEmbedUrl} className="h-[760px] w-full border-0 bg-white" loading="lazy" />
            ) : partnerFormUrl ? (
              <a href={partnerFormUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-md bg-primary-900 px-6 py-3 font-semibold text-white hover:bg-primary-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-900">Open the CPN partnership enquiry form</a>
            ) : (
              <p className="border-l-4 border-primary-800 bg-gray-50 px-5 py-4 font-medium text-gray-800">The approved CPN partnership form will be available here soon.</p>
            )}
          </div>
          <p className="mt-5 text-sm text-gray-700">Please review the <Link to="/privacy" className="font-semibold underline">Privacy Policy</Link> before submitting an enquiry.</p>
        </div>
      </section>
    </main>
  );
}

export default Partner;

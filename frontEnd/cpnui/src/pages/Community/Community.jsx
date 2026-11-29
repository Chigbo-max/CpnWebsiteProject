import { Link } from 'react-router-dom';
import { CalendarDays, HandHelping, MessageCircle, Users, BookOpen } from 'lucide-react';
import usePageMeta from '../../helpers/usePageMeta';

const communityWays = [
  {
    title: 'Conversations',
    description: 'Engage with questions and experiences relating to faith, work, leadership and professional life.',
    icon: MessageCircle,
  },
  {
    title: 'Shared Learning',
    description: 'Learn from the experiences, insights and expertise of other Christian professionals.',
    icon: BookOpen,
  },
  {
    title: 'Prayer and Fellowship',
    description: 'Take part in opportunities for prayer, fellowship and mutual encouragement.',
    icon: HandHelping,
  },
  {
    title: 'Events and Gatherings',
    description: 'Connect through relevant online or in-person activities, conferences and community gatherings.',
    icon: CalendarDays,
  },
  {
    title: 'Contribution',
    description: 'Share your experiences, skills and perspectives to help others learn and strengthen the network.',
    icon: Users,
  },
];

function Community() {
  usePageMeta({
    title: 'CPN Community | Connect with Christian Professionals',
    description: "Connect with Christian professionals through CPN's community, conversations, learning opportunities and gatherings focused on faith and work.",
  });
  return (
    <main className="w-full pt-20 lg:pt-24">
      <section className="bg-primary-900 px-6 py-20 text-white sm:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-sm font-semibold uppercase text-accent-300">Our Community</p>
          <h1 className="max-w-3xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">You Don&apos;t Have to Figure It Out Alone.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-200 sm:text-xl">
            Faith and work raise questions worth thinking through together. CPN creates opportunities for Christian professionals to connect, share experiences and learn from one another as they navigate their professional lives.
          </p>
          <Link to="/join" className="mt-8 inline-flex min-h-12 items-center justify-center rounded-md bg-accent-400 px-6 py-3 font-bold text-primary-900 hover:bg-accent-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            Join the Community
          </Link>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 lg:py-20" aria-labelledby="community-expect-title">
        <div className="mx-auto max-w-7xl">
          <h2 id="community-expect-title" className="mb-10 text-3xl font-black text-primary-900 sm:text-4xl">What You Can Expect</h2>
          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {communityWays.map(({ title, description, icon: Icon }) => (
              <article key={title} className="border-t-2 border-accent-500 pt-5">
                <Icon aria-hidden="true" className="mb-4 h-7 w-7 text-primary-800" />
                <h3 className="mb-2 text-xl font-bold text-primary-900">{title}</h3>
                <p className="leading-relaxed text-gray-700">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-accent-100 px-6 py-16 sm:px-10 lg:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-black text-primary-900 sm:text-4xl">Be Part of the Conversation</h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-gray-800">
            If you are looking for a community that lives out an authentic faith through how they work, lead, and influence, we invite you to connect with us.
          </p>
          <Link to="/join" className="mt-7 inline-flex min-h-12 items-center justify-center rounded-md bg-primary-900 px-6 py-3 font-semibold text-white hover:bg-primary-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-900">
            Join Us
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Community;

import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Headphones, Search, ExternalLink } from 'lucide-react';
import podcastArtwork from '../../assets/cpnPodcast.png';
import articleArtwork from '../../assets/bookshelf.jpeg';
import usePageMeta from '../../helpers/usePageMeta';

const podcastUrl = import.meta.env.VITE_CPN_PODCAST;
const youtubeUrl = import.meta.env.VITE_YOUTUBE_LINK;

const resourceItems = [
  {
    type: 'Audio Podcast',
    title: 'CPN Podcast',
    description: 'Listen to conversations about faith, work, leadership and professional life through a Christian lens.',
    path: '/Resources/listen',
    image: podcastArtwork,
    imageAlt: 'CPN podcast artwork',
  },
  {
    type: 'Articles',
    title: 'Articles and Reflections',
    description: 'Read CPN articles and reflections for Christian professionals considering faith in their working lives.',
    path: '/InsideCPN/blog',
    image: articleArtwork,
    imageAlt: 'Books on a shelf',
  },
  ...(youtubeUrl ? [{
    type: 'Video Podcast',
    title: 'CPN Video Podcast',
    description: 'Watch CPN video conversations about faith, work and professional life.',
    url: youtubeUrl,
    image: podcastArtwork,
    imageAlt: 'CPN podcast artwork',
  }] : []),
];

const resourceTypes = ['All resources', 'Video Podcast', 'Audio Podcast', 'Articles', 'Bible Plans'];

function ResourcesLanding() {
  usePageMeta({
    title: 'CPN Resources | Podcast, Articles & Bible Plans',
    description: "Explore CPN's podcast, articles, videos and Bible plans for Christian professionals seeking to live out their faith in the marketplace.",
  });
  const [query, setQuery] = useState('');
  const [type, setType] = useState('All resources');

  const filteredResources = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return resourceItems.filter((resource) => {
      const matchesType = type === 'All resources' || resource.type === type;
      const matchesQuery = !normalizedQuery || `${resource.title} ${resource.description}`.toLowerCase().includes(normalizedQuery);
      return matchesType && matchesQuery;
    });
  }, [query, type]);

  return (
    <main className="w-full pt-20 lg:pt-24">
      <section className="bg-primary-900 px-6 py-20 text-white sm:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-sm font-semibold uppercase text-accent-300">CPN Resources</p>
          <h1 className="max-w-3xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">Resources for Faith at Work</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-200 sm:text-xl">
            Explore conversations, reflections and learning resources that help you think through how your faith shapes the way you work, lead and relate with others.
          </p>
          <a href="#resource-library" className="mt-8 inline-flex min-h-12 items-center justify-center rounded-md bg-accent-400 px-6 py-3 font-bold text-primary-900 hover:bg-accent-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            Explore the Resources
          </a>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 className="text-3xl font-black text-primary-900 sm:text-4xl">Think. Learn. Apply.</h2>
          <div className="space-y-5 text-lg leading-relaxed text-gray-700">
            <p>The questions we encounter in professional life deserve thoughtful attention.</p>
            <p>Through conversations, articles, videos and other learning resources, CPN considers how Christian faith relates to the decisions we make, the people we work with and the responsibilities we carry.</p>
            <p>Explore the resources below and find something relevant to your work, leadership or season of professional life.</p>
          </div>
        </div>
      </section>

      <section id="resource-library" className="bg-gray-50 px-6 py-16 sm:px-10 lg:py-20" aria-labelledby="resource-library-title">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 id="resource-library-title" className="text-3xl font-black text-primary-900 sm:text-4xl">Browse the Resource Library</h2>
              <p className="mt-2 text-gray-700">Search by title or topic, or choose a resource type.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 md:w-auto">
              <label className="relative block">
                <span className="sr-only">Search resources</span>
                <Search aria-hidden="true" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                <input value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder="Search resources" className="min-h-11 w-full rounded-md border border-gray-400 bg-white py-2 pl-9 pr-3 text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-800" />
              </label>
              <label>
                <span className="sr-only">Filter by resource type</span>
                <select value={type} onChange={(event) => setType(event.target.value)} className="min-h-11 w-full rounded-md border border-gray-400 bg-white px-3 text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-800">
                  {resourceTypes.map((resourceType) => <option key={resourceType}>{resourceType}</option>)}
                </select>
              </label>
            </div>
          </div>
          {filteredResources.length ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredResources.map((resource) => (
                <article key={resource.type} className="overflow-hidden border border-gray-200 bg-white">
                  <img src={resource.image} alt={resource.imageAlt} className="aspect-[16/10] w-full object-cover" loading="lazy" />
                  <div className="p-6">
                    <p className="mb-2 text-sm font-semibold uppercase text-primary-700">{resource.type}</p>
                    <h3 className="text-xl font-bold text-primary-900">{resource.title}</h3>
                    <p className="mt-3 leading-relaxed text-gray-700">{resource.description}</p>
                    {resource.path ? (
                      <Link to={resource.path} className="mt-5 inline-flex items-center gap-2 font-semibold text-primary-900 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-800">
                        {resource.type === 'Audio Podcast' ? 'Explore Podcast Episodes' : 'Explore Articles'}
                      </Link>
                    ) : (
                      <a href={resource.url} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 font-semibold text-primary-900 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-800">
                        Watch Video <ExternalLink aria-hidden="true" className="h-4 w-4" />
                      </a>
                    )}
                    {resource.type === 'Audio Podcast' && podcastUrl && (
                      <a href={podcastUrl} target="_blank" rel="noreferrer" className="mt-3 flex items-center gap-2 text-sm font-semibold text-primary-800 underline underline-offset-4">
                        <Headphones aria-hidden="true" className="h-4 w-4" /> Listen on Spotify
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="border-l-4 border-accent-500 bg-white px-5 py-4 text-gray-800" role="status">
              {type === 'Bible Plans'
                ? 'Bible plans will appear here soon.'
                : type === 'Video Podcast' && !youtubeUrl
                  ? 'No video podcast links are available yet.'
                  : 'No resources match your search. Try another title, topic or category.'}
            </p>
          )}
        </div>
      </section>

      <section className="bg-accent-100 px-6 py-14 sm:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-black text-primary-900 sm:text-3xl">Stay Connected with CPN</h2>
            <p className="mt-2 max-w-2xl text-gray-800">Receive updates when new resources, podcast conversations and other CPN content become available.</p>
          </div>
          <Link to="/#newsletter-signup" className="inline-flex min-h-12 items-center justify-center rounded-md bg-primary-900 px-5 py-3 font-semibold text-white hover:bg-primary-800">Subscribe to Our Newsletter</Link>
        </div>
      </section>
    </main>
  );
}

export default ResourcesLanding;

import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from "framer-motion";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendarAlt, faMapMarkerAlt, faClock } from '@fortawesome/free-solid-svg-icons';
import SimpleSpinner from '../../components/SimpleSpinner';
import { useGetEventsQuery } from '../../features/event/eventApi';
import JoinCommunityBanner from "../../components/JoinCommunityBanner";
import usePageMeta from '../../helpers/usePageMeta';

function Events() {
  usePageMeta({
    title: 'CPN Events | Gatherings for Christian Professionals',
    description: 'Discover upcoming CPN events, gatherings and learning opportunities for Christian professionals interested in faith, work and leadership.',
  });
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [page, setPage] = useState(1);
  const PER_PAGE = 10;

  const { data, isLoading, isError, error } = useGetEventsQuery();
  const events = useMemo(() => {
    return data?.events ?? [];
  }, [data]);


  const filtered = useMemo(() => {
    let data = events;
    if (search) {
      data = data.filter(ev =>
        (ev.title || '').toLowerCase().includes(search.toLowerCase()) ||
        (ev.description || '').toLowerCase().includes(search.toLowerCase())
      );
    }
    if (typeFilter) {
      data = data.filter(ev => ev.event_type === typeFilter);
    }
    return data;
  }, [search, typeFilter, events]);

  const { upcomingAndCurrent, past } = useMemo(() => {
    const now = new Date();
    const upcomingAndCurrent = [];
    const past = [];

    filtered.forEach((event) => {
      if (new Date(event.end_time) < now) {
        past.push(event);
      } else {
        upcomingAndCurrent.push(event);
      }
    });

    upcomingAndCurrent.sort((first, second) => new Date(first.start_time) - new Date(second.start_time));
    past.sort((first, second) => new Date(second.start_time) - new Date(first.start_time));
    return { upcomingAndCurrent, past };
  }, [filtered]);

  const totalPages = Math.ceil(upcomingAndCurrent.length / PER_PAGE);
  const paginatedUpcoming = useMemo(() => {
    const start = (page - 1) * PER_PAGE;
    return upcomingAndCurrent.slice(start, start + PER_PAGE);
  }, [upcomingAndCurrent, page]);

  return (
    <div className="w-full">
      <section className="relative w-full min-h-[400px] sm:min-h-[500px] flex items-center justify-center text-center overflow-hidden">
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            background: `linear-gradient(rgba(17, 24, 38, 0.9), rgba(17, 24, 38, 0.9)), url('https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />
        <div className="relative z-20 flex flex-col justify-center items-center w-full px-6 py-20 mx-auto">
          <motion.h1
            initial={{ x: "-100vw", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-accent-500 mb-6"
          >
            Let&apos;s Meet, Learn and Connect
          </motion.h1>
          <motion.p
            initial={{ x: "100vw", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="text-xl sm:text-2xl md:text-3xl text-white max-w-4xl mx-auto leading-relaxed"
          >
            Discover opportunities to gather with Christian professionals, engage with relevant conversations and learn together about faith, work and leadership.
          </motion.p>
          <a href="#upcoming-events" className="mt-3 inline-flex min-h-12 items-center justify-center rounded-md bg-accent-500 px-6 py-3 font-semibold text-primary-900 hover:bg-accent-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            Explore Upcoming Events
          </a>
        </div>
      </section>

      <div className="w-full px-4 sm:px-6 lg:px-8 py-16 bg-gradient-to-br from-gray-50 to-amber-50">
        <div className="max-w-7xl mx-auto">
          <section className="mb-12 max-w-4xl" aria-labelledby="events-intro-title">
            <h2 id="events-intro-title" className="text-3xl font-bold text-primary-900">Gather Around What Matters</h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-700">Some conversations are better shared. CPN events create opportunities for Christian professionals to meet, exchange ideas, learn from one another and engage with questions that matter in the workplace and beyond.</p>
            <p className="mt-3 text-lg leading-relaxed text-gray-700">From online gatherings to in-person events, find out what is coming up and how to take part.</p>
          </section>
          {/* Search and Filter Section */}
          <div className="mb-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <input
                type="text"
                placeholder="Search events..."
                value={search}
                onChange={e => { setSearch(e.target.value); setPage(1); }}
                className="w-full sm:w-80 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent-500 bg-white shadow-sm"
              />
              <select
                value={typeFilter}
                onChange={e => { setTypeFilter(e.target.value); setPage(1); }}
                className="px-4 py-3 rounded-lg border border-gray-300 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-accent-500"
              >
                <option value="">All Types</option>
                <option value="physical">Physical</option>
                <option value="virtual">Virtual</option>
              </select>
            </div>
          </div>

          <section id="upcoming-events" className="mb-16 scroll-mt-24">
            {isLoading ? (
              <SimpleSpinner message="Loading events..." />
            ) : isError ? (
              <div className="text-center py-12 text-red-400">{error?.data?.message || error?.message || 'Error loading events.'}</div>
            ) : paginatedUpcoming.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon icon={faCalendarAlt} className="text-4xl text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">Nothing Scheduled Right Now</h3>
                <p className="mx-auto max-w-2xl text-gray-600">There are no upcoming CPN events listed at the moment. In the meantime, explore our resources or connect with the community to stay engaged with conversations about faith and work.</p>
                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                  <Link to="/Resources" className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary-900 px-5 py-3 font-semibold text-white hover:bg-primary-800">Explore Resources</Link>
                  <Link to="/community" className="inline-flex min-h-11 items-center justify-center rounded-md border border-primary-900 px-5 py-3 font-semibold text-primary-900 hover:bg-primary-50">Join the Community</Link>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {paginatedUpcoming.map(ev => (
                  ev.event_id && (
                    <motion.div
                      key={ev.event_id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-gray-200 overflow-hidden"
                    >
                      <Link to={`/events/${ev.event_id}`} className="block">
                        {ev.image_url ? (
                          <div className="aspect-video bg-gray-200">
                            <img
                              src={ev.image_url}
                              alt={ev.title}
                              className="w-full h-full object-cover"
                              onError={e => { e.target.onerror = null; e.target.src = '/cpnBanner.png'; }}
                            />
                          </div>
                        ) : (
                          <div className="aspect-video bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center">
                            <FontAwesomeIcon icon={faCalendarAlt} className="text-4xl text-white" />
                          </div>
                        )}
                        <div className="p-6">
                          <div className="flex items-center gap-2 mb-3">
                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${new Date(ev.end_time) < new Date()
                                ? 'bg-gray-400 text-white'
                                : new Date(ev.start_time) <= new Date() && new Date(ev.end_time) >= new Date()
                                  ? 'bg-green-600 text-white'
                                  : 'bg-amber-600 text-white'
                              }`}>
                              {new Date(ev.end_time) < new Date()
                                ? 'Past Event'
                                : new Date(ev.start_time) <= new Date() && new Date(ev.end_time) >= new Date()
                                  ? 'Current Event'
                                  : 'Upcoming Event'
                              }
                            </span>                          <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${ev.event_type === 'virtual'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-green-100 text-green-800'
                              }`}>
                              {ev.event_type === 'virtual' ? 'Virtual' : 'Physical'}
                            </span>
                          </div>
                          <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">{ev.title}</h3>
                          <div className="space-y-2 mb-4 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <FontAwesomeIcon icon={faClock} className="text-accent-500" />
                              <span>{new Date(ev.start_time).toLocaleDateString()} at {new Date(ev.start_time).toLocaleTimeString()}</span>
                            </div>
                            {ev.location_address && (
                              <div className="flex items-center gap-2">
                                <FontAwesomeIcon icon={faMapMarkerAlt} className="text-accent-500" />
                                <span className="line-clamp-1">{ev.location_address}</span>
                              </div>
                            )}
                          </div>
                          <p className="text-gray-700 mb-4 line-clamp-3">{ev.description?.slice(0, 120)}...</p>
                          <div className="flex justify-between items-center">
                            <span className="inline-block px-4 py-2 rounded-lg text-sm font-semibold bg-accent-600 text-white hover:bg-accent-700 transition-colors">
                              Register Now
                            </span>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  )
                ))}
              </div>
            )}
            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 font-semibold disabled:opacity-50 hover:bg-gray-300 transition-colors"
                >
                  Previous
                </button>
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPage(i + 1)}
                    className={`px-4 py-2 rounded-lg font-semibold transition-colors ${page === i + 1
                        ? 'bg-amber-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 font-semibold disabled:opacity-50 hover:bg-gray-300 transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </section>

          {/* Past Events Section */}
          {past.length > 0 && (
            <section>
              <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-primary-900 text-center">Past Events</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {past.map(ev => (
                  <div key={ev.event_id} className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden opacity-75">
                    {ev.image_url ? (
                      <div className="aspect-video bg-gray-200">
                        <img
                          src={ev.image_url}
                          alt={ev.title}
                          className="w-full h-full object-cover"
                          onError={e => { e.target.onerror = null; e.target.src = '/cpnBanner.png'; }}
                        />
                      </div>
                    ) : (
                      <div className="aspect-video bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center">
                        <FontAwesomeIcon icon={faCalendarAlt} className="text-4xl text-white" />
                      </div>
                    )}
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gray-400 text-white">Past Event</span>
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${ev.event_type === 'virtual'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-green-100 text-green-800'
                          }`}>
                          {ev.event_type === 'virtual' ? 'Virtual' : 'Physical'}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-primary-900 mb-3">{ev.title}</h3>
                      <div className="space-y-2 mb-4 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <FontAwesomeIcon icon={faClock} className="text-gray-500" />
                          <span>{new Date(ev.start_time).toLocaleDateString()}</span>
                        </div>
                        {ev.location_address && (
                          <div className="flex items-center gap-2">
                            <FontAwesomeIcon icon={faMapMarkerAlt} className="text-gray-500" />
                            <span className="line-clamp-1">{ev.location_address}</span>
                          </div>
                        )}
                      </div>
                      <p className="text-gray-700 mb-4 line-clamp-3">{ev.description?.slice(0, 120)}...</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
      <JoinCommunityBanner />
    </div>
  );
}

export default Events;

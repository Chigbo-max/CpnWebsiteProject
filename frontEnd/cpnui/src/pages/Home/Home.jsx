import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen, CalendarDays, Users } from 'lucide-react';
import CpnHeroImage from '../../assets/cpn-home-hero.jpeg';
import podcastArtwork from '../../assets/cpnPodcast.png';
import Features from '../../components/HomeAbout/Features';
import HomeNewsletterSignup from '../../components/newLetter/HomeNewsletterSignup';
import usePageMeta from '../../helpers/usePageMeta';

const podcastUrl = import.meta.env.VITE_CPN_PODCAST;
const youtubeUrl = import.meta.env.VITE_YOUTUBE_LINK;

const offers = [
	{
		title: 'Community',
		description:
			'Connect with Christian professionals, take part in conversations and learn from others navigating faith and work.',
		link: '/community',
		linkText: 'Explore the Community',
		icon: Users,
	},
	{
		title: 'Resources',
		description:
			'Access conversations, articles, videos and other resources that help you think through faith in professional life.',
		link: '/Resources',
		linkText: 'Explore Resources',
		icon: BookOpen,
	},
	{
		title: 'Events',
		description:
			'Find opportunities to gather, learn, exchange ideas and engage with other Christian professionals.',
		link: '/events',
		linkText: 'View Events',
		icon: CalendarDays,
	},
];

function Home() {
	usePageMeta({
		title: 'Christian Professionals Network | Faith at Work',
		description:
			'CPN is a community for Christian professionals who want to live out an authentic faith through how they work, lead, and influence.',
	});

	return (
		<main className="w-full">
			<section className="w-full bg-white pt-20 lg:pt-24">
				<div className="mx-auto grid min-h-[620px] max-w-7xl grid-cols-1 items-center gap-10 px-6 py-14 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-20">
					<div className="max-w-2xl">
						<p className="mb-5 text-sm font-semibold uppercase text-accent-700 sm:text-base">
							Christian Professionals Network
						</p>
						<h1 className="mb-6 text-4xl font-black leading-tight text-primary-900 sm:text-5xl lg:text-6xl">
							Faith at work. Excellence in practice.
						</h1>
						<p className="mb-8 max-w-xl text-lg leading-relaxed text-gray-700 sm:text-xl">
							Christian Professionals Network (CPN) is a community for Christian
							professionals who want to live out an authentic faith through how
							they work, lead, and influence.
						</p>
						<div className="flex flex-col gap-3 sm:flex-row">
							<Link
								to="/join"
								className="inline-flex min-h-12 items-center justify-center rounded-md bg-primary-900 px-6 py-3 font-semibold text-white hover:bg-primary-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600"
							>
								Join the CPN Community
							</Link>
							<Link
								to="/InsideCPN/about"
								className="inline-flex min-h-12 items-center justify-center rounded-md border border-primary-900 px-6 py-3 font-semibold text-primary-900 hover:bg-primary-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600"
							>
								Discover CPN
							</Link>
						</div>
					</div>
					<div className="relative min-h-[320px] overflow-hidden rounded-md bg-gray-100 sm:min-h-[420px]">
						<img
							src={CpnHeroImage}
							alt="Christian professionals gathered at a CPN event"
							className="absolute inset-0 h-full w-full object-cover"
							fetchPriority="high"
						/>
					</div>
				</div>
			</section>

			<Features />

			<section
				className="px-6 py-12 sm:px-10 lg:py-16"
				aria-labelledby="offers-title"
			>
				<div className="mx-auto max-w-7xl">
					<div className="mb-10 max-w-3xl">
						<p className="mb-3 text-sm font-semibold uppercase text-primary-700">
							Connect with CPN
						</p>
						<h2
							id="offers-title"
							className="text-3xl font-black text-primary-900 sm:text-4xl"
						>
							A Community for Faith and Work
						</h2>
						<p className="mt-4 text-lg leading-relaxed text-gray-700">
							Whether you are looking for thoughtful conversations, resources to
							guide your professional life or a community of people who share your
							convictions, there are different ways to connect with CPN.
						</p>
					</div>
					<div className="grid gap-8 md:grid-cols-3">
						{offers.map(
							({ title, description, link, linkText, icon: Icon }) => (
								<article key={title} className="border-t-2 border-accent-500 pt-5">
									<Icon
										aria-hidden="true"
										className="mb-5 h-8 w-8 text-primary-800"
									/>
									<h3 className="text-xl font-bold text-primary-900">
										{title}
									</h3>
									<p className="mt-3 min-h-20 leading-relaxed text-gray-700">
										{description}
									</p>
									<Link
										to={link}
										className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-primary-900 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-800"
									>
										{linkText}
										<ArrowUpRight aria-hidden="true" className="h-4 w-4" />
									</Link>
								</article>
							)
						)}
					</div>
				</div>
			</section>

			<section
				className="bg-primary-900 px-6 py-16 text-white sm:px-10 lg:py-20"
				aria-labelledby="featured-podcast-title"
			>
				<div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
					<img
						src={podcastArtwork}
						alt="Christian Professionals Network podcast artwork"
						className="mx-auto aspect-square w-full max-w-sm object-cover"
						loading="lazy"
					/>
					<div>
						<p className="mb-3 text-sm font-semibold uppercase text-accent-300">
							Featured Resource
						</p>
						<h2
							id="featured-podcast-title"
							className="text-3xl font-black leading-tight sm:text-4xl"
						>
							Conversations About Faith and Work
						</h2>
						<p className="mt-5 text-lg leading-relaxed text-gray-200">
							What does it look like to follow Jesus in the everyday realities of
							professional life? Through honest conversations and practical
							reflections, the CPN podcast considers the questions, decisions and
							experiences that shape how we work, lead and relate with others.
						</p>
						<p className="mt-4 text-lg text-gray-200">
							Listen in and take the conversation with you.
						</p>
						<div className="mt-7 flex flex-col gap-3 sm:flex-row">
							{youtubeUrl && (
								<a
									href={youtubeUrl}
									target="_blank"
									rel="noreferrer"
									className="inline-flex min-h-12 items-center justify-center rounded-md bg-accent-400 px-6 py-3 font-semibold text-primary-900 hover:bg-accent-300"
								>
									Watch on YouTube
								</a>
							)}
							{podcastUrl && (
								<a
									href={podcastUrl}
									target="_blank"
									rel="noreferrer"
									className="inline-flex min-h-12 items-center justify-center rounded-md border border-white px-6 py-3 font-semibold text-white hover:bg-white hover:text-primary-900"
								>
									Listen on Spotify
								</a>
							)}
						</div>
					</div>
				</div>
			</section>

			<HomeNewsletterSignup />
		</main>
	);
}

export default Home;

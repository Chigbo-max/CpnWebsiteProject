import React from "react";
import { Target, Eye, Leaf, Users, HandHeart, Scale, User as UserTie, CheckCircle, Church } from 'lucide-react';
import bgImage from "../../assets/cpnevent1.jpg";
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ceo from "../../assets/Hadassah.jpg";
import commanager from "../../assets/Uju.jpg";
import chigbo from "../../assets/chigbo.jpg"
import JoinCommunityBanner from "../../components/JoinCommunityBanner";
import usePageMeta from '../../helpers/usePageMeta';


const team = [
  { name: 'Hadassah', role: 'Convener', img: ceo },
  { name: 'Uju', role: 'Community Manager', img: commanager },
  { name: 'Chigbo', role: 'Software Engineer', img: chigbo },

];

const values = [
  { icon: <Leaf className="text-3xl mb-2 text-amber-400" />, label: 'God-honouring stewardship' },
  { icon: <Users className="text-3xl mb-2 text-amber-400" />, label: 'Authentic relationship' },
  { icon: <HandHeart className="text-3xl mb-2 text-amber-400" />, label: 'Collaboration and co-creation' },
  { icon: <Scale className="text-3xl mb-2 text-amber-400" />, label: 'Humility and integrity' },
  { icon: <UserTie className="text-3xl mb-2 text-amber-400" />, label: 'Excellent and diligent work' },
];

function About() {
  usePageMeta({
    title: 'About CPN | Christian Professionals Network',
    description: 'Learn about Christian Professionals Network (CPN), our purpose and how we equip Christian professionals for meaningful influence in the marketplace.',
  });
  return (
    <div className="w-full overflow-x-hidden">
      <section className="relative w-full min-h-screen flex items-center justify-center text-center overflow-hidden">
        <div
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            backgroundImage: `url(${bgImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            zIndex: 0,
          }}
        >
          <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-80 z-10" />
        </div>
        <div className="relative z-20 flex flex-col justify-center items-center w-full px-6 py-20 mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-accent-400 text-lg sm:text-xl md:text-2xl font-semibold mb-4 mt-16 tracking-wide"
          >
            Christian Professionals Network
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white mb-8 drop-shadow-lg leading-tight mx-auto"
          >
            Faith in the Marketplace. Purpose in Our Work.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white mb-12 mx-auto drop-shadow leading-relaxed max-w-5xl"
          >
            Christian Professionals Network (CPN) equips Christian professionals for meaningful influence in the marketplace. We create opportunities to connect, grow, learn and contribute as we consider what it means to live out our faith in our professional lives.
          </motion.p>
          <div className="relative z-20 flex flex-col gap-3 sm:flex-row">
            <Link to="/community" className="rounded-md bg-accent-400 px-6 py-3 font-semibold text-primary-900 hover:bg-accent-300">Explore the Community</Link>
            <Link to="/Resources" className="rounded-md border border-white px-6 py-3 font-semibold text-white hover:bg-white hover:text-primary-900">Explore Our Resources</Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto py-16 px-4 sm:px-6 text-center">
        <h2 className="text-4xl font-extrabold mb-4 text-accent-400">Who We Are</h2>
        <p className="text-xl sm:text-2xl text-primary-900 mb-6 font-semibold">
          Christian Professionals Network (CPN) is a vibrant community of Christian professionals committed to excellence, integrity and meaningful influence in the marketplace.
        </p>
        <p className="text-lg sm:text-xl text-gray-700 mb-5">
          We believe our faith should be evident in the quality of our work, the integrity of our character and the excellence of our execution. We cultivate professionals who are diligent, trustworthy, competent and exemplary, refusing mediocrity, negligence and complacency.
        </p>
        <p className="text-lg sm:text-xl text-gray-700 mb-5">
          We are people who work excellently, lead courageously and influence intentionally, bringing the character and values of Christ into every industry, profession and sphere of influence we occupy.
        </p>
        <p className="text-lg sm:text-xl text-gray-700">
          CPN is a place of learning, growth, authenticity and refreshment, where Christian leaders and professionals are equipped, encouraged and strengthened to live out their faith and influence their workplaces well.
        </p>
      </section>

      {/* Vision and mission */}
      <section className="max-w-7xl mx-auto py-12 px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-primary-900 p-8 rounded-xl shadow-lg flex flex-col items-center text-center">
            <Eye className="w-12 h-12 text-accent-400 mb-4" />
            <h3 className="text-2xl text-white font-bold mb-2">Our Vision</h3>
            <p className="text-lg text-white">Raising Godly, Excellent, Ethical Christian Professionals who will rise, thrive and take over their respective industries by practically applying Bible-based principles to achieve replicable results.</p>
          </div>
          <div className="bg-primary p-8 rounded-xl shadow-lg flex flex-col items-center text-center">
            <Target className="w-12 h-12 text-accent-400 mb-4" />
            <h3 className="text-2xl font-bold mb-2">Our Mission</h3>
            <p className="text-lg text-gray-700">To mentor and raise ethical, excellent Christian professionals who will rise, thrive and take over their industries and workplaces for the Kingdom, using practical Bible-based principles to rise to positions of influence and power.</p>
          </div>
        </div>
      </section>

      {/* Values - Responsive layout with icons, icon stands alone */}
<section className="w-full bg-white py-12 px-4 sm:px-6">
  <h3 className="text-3xl font-extrabold text-primary-900 mb-8 text-center">
    Our Values
  </h3>
  <div className="flex flex-col md:flex-row justify-center items-center gap-8 max-w-7xl mx-auto flex-wrap">
    {values.map((val, idx) => (
      <motion.div
        key={idx}
        className="flex flex-col items-center justify-center w-full max-w-xs min-h-[180px] text-center flex-shrink-0 mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: idx * 0.2, duration: 0.6, type: 'spring' }}
        whileHover={{ scale: 1.05 }}
      >
        <div className="flex items-center justify-center w-20 h-20 rounded-full bg-accent-500 mb-4 shadow-lg">
          {React.cloneElement(val.icon, { className: 'w-10 h-10 text-white' })}
        </div>
        <span className="text-lg font-semibold text-white mt-2 bg-primary-900 px-2 py-2 rounded-lg">
          {val.label}
        </span>
      </motion.div>
    ))}
  </div>
</section>

      {/* Commitments + Statement of Faith - joined, dark background */}
      <section className="w-full bg-gradient-to-br from-primary-800 to-primary-900 py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-3xl font-extrabold text-white mb-6 flex items-center gap-3"><CheckCircle className="w-8 h-8 text-accent-400" /> Our Commitments</h3>
            <ol className="list-decimal list-inside text-lg text-gray-200 space-y-3 font-medium">
              <li>Esteem the local church – we value and work to see it flourish.</li>
              <li>Remain apolitical – we honor and submit to local authorities as those put in place by God.</li>
              <li>Treat others with respect and dignity – we foster authentic relationships and respect all members.</li>
              <li>Promote safe spaces for sharing, learning, and growth in faith and work.</li>
              <li>Promote the common good of the Christian faith and act upon Christian values in the workplace</li>
            </ol>
          </div>
          <div>
            <h3 className="text-3xl font-extrabold text-white mb-6 flex items-center gap-3"><Church className="w-8 h-8 text-accent-400" /> Statement of Faith</h3>
            <blockquote className="bg-primary-800 p-6 rounded-lg text-gray-100 italic text-lg font-small">
              So here’s what I want you to do, God helping you: Take your everyday, ordinary life—your sleeping, eating, going-to-work, and walking-around life—and place it before God as an offering. Embracing what God does for you is the best thing you can do for him.
              Don’t become so well-adjusted to your culture that you fit into it without even thinking. Instead, fix your attention God.... -ROM 12: 1-2a MSG </blockquote>
          </div>
        </div>
      </section>

     

      {/* Call to Action */}
      <section className="max-w-7xl mx-auto py-12 px-4 sm:px-6 text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">There Is More to Faith and Work</h3>
        <p className="text-lg text-gray-700 mb-6">If you are thinking about how your faith shapes your professional life, connect with CPN, explore our resources and become part of the conversation.</p>
        <Link to="/join" className="inline-flex min-h-12 items-center justify-center rounded-md bg-primary-900 px-6 py-3 font-semibold text-white hover:bg-primary-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-900">
          Join Us
        </Link>
      </section>

      <JoinCommunityBanner />
    </div>
  );
}

export default About;

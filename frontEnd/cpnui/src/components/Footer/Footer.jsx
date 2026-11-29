import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInstagram, faLinkedin, faSpotify, faWhatsapp, faYoutube } from '@fortawesome/free-brands-svg-icons';
import FooterLogo from "../../assets/ChristianProfessionalsNetwork.png";
import { Link } from "react-router-dom";




const cpnPodcast = import.meta.env.VITE_CPN_PODCAST;
const instagramLink = import.meta.env.VITE_INSTAGRAM_LINK;
const linkedinLink = import.meta.env.VITE_LINKEDIN_LINK;
const youtubeLink = import.meta.env.VITE_YOUTUBE_LINK;

const exploreLinks = [
    { title: "Home", path: "/" },
    { title: "About Us", path: "/InsideCPN/about" },
    { title: "Our Community", path: "/community" },
    { title: "Resources", path: "/Resources" },
    { title: "Events", path: "/events" }
];

const getInvolvedLinks = [
    { title: "Join Us", path: "/join" },
    { title: "Partner With Us", path: "/partner" },
    { title: "Contact Us", path: "/contactUs" },
];

const socialLinks = [
    { icon: faInstagram, url: instagramLink, label: "Instagram" },
    { icon: faLinkedin, url: linkedinLink, label: "LinkedIn" },
    { icon: faYoutube, url: youtubeLink, label: "YouTube" },
    { icon: faSpotify, url: cpnPodcast, label: "Spotify" },   
];

function Footer() {
    return (
        <footer className="bg-primary-900 text-white w-full">
            {/* Main Footer Content */}
            <div className="w-full px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                        
                        {/* Company Info */}
                        <div className="sm:col-span-2 lg:col-span-1">
                            <img 
                                src={FooterLogo} 
                                alt="CPN Logo" 
                                className="w-32 sm:w-40 h-auto mb-4 mt-[-50px] sm:mb-6"
                            />
                            <p className="text-gray-300 text-sm leading-relaxed mb-4 sm:mb-6">
                                Empowering professionals to excel in their industries through biblical principles, 
                                ethical leadership, and Kingdom-focused excellence.
                            </p>
                        </div>

                        {/* Explore */}
                        <div className="sm:col-span-1">
                            <h3 className="text-base sm:text-lg font-bold text-accent-400 mb-4 sm:mb-6">Explore</h3>
                            <ul className="space-y-2 sm:space-y-3">
                                {exploreLinks.map((link, idx) => (
                                    <li key={idx}>
                                        <Link 
                                            to={link.path}
                                            className="text-gray-300 hover:text-accent-500 transition-colors duration-200 block py-1"
                                        >
                                            {link.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Get Involved */}
                        <div className="sm:col-span-1">
                            <h3 className="text-base sm:text-lg font-bold text-accent-400 mb-4 sm:mb-6">Get Involved</h3>
                            <ul className="space-y-2 sm:space-y-3">
                                {getInvolvedLinks.map((resource, index) => (
                                    <li key={index}>
                                        <Link 
                                            to={resource.path}
                                            className="text-gray-300 hover:text-accent-500 transition-colors duration-300 text-sm"
                                        >
                                            {resource.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Stay Connected */}
                        <div className="sm:col-span-2 lg:col-span-1">
                            <h3 className="text-base sm:text-lg font-bold text-accent-400 mb-4 sm:mb-6">Stay Connected</h3>
                            <ul className="space-y-2 sm:space-y-3">
                                {socialLinks.map((social) => (
                                    <li key={social.label}>
                    
                                            <a href={social.url} target="_blank" rel="noopener noreferrer" aria-label={`Follow CPN on ${social.label}`} className="inline-flex items-center gap-3 py-1 text-gray-300 hover:text-accent-400">
                                                <FontAwesomeIcon icon={social.icon} aria-hidden="true" className="w-4" />
                                                {social.label}
                                            </a>
                                         
                                    </li>
                                ))}
                                <li><Link to="/#newsletter-signup" className="block py-1 text-gray-300 hover:text-accent-400">Newsletter</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-800 w-full">
                <div className="w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex flex-col sm:flex-row justify-between items-center space-y-3 sm:space-y-0">
                            <div className="text-center sm:text-left">
                                <p className="text-gray-400 text-xs sm:text-sm">
                                    &copy; 2026 Christian Professionals Network. All Rights Reserved.
                                </p>
                            </div>
                            <div className="flex flex-wrap justify-center sm:justify-end gap-4 sm:gap-6 text-xs sm:text-sm">
                                <Link to="/privacy" className="text-gray-400 hover:text-accent-500 transition-colors duration-300">
                                    Privacy Policy
                                </Link>
                                <Link to="/terms" className="text-gray-400 hover:text-accent-500 transition-colors duration-300">
                                    Terms of Service
                                </Link>
                                <Link to="/contactUs" className="text-gray-400 hover:text-accent-500 transition-colors duration-300">
                                    Support
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
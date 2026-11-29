import { navBarItems } from '../../helpers/NavBarItems.jsx'
import { Link } from "react-router-dom"
import Logo from "../../assets/ChristianProfessionalsNetwork.png"
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

function NavBar() {
        const [openLink, setOpenLink] = useState(false);
        const toggleBar = () => setOpenLink((isOpen) => !isOpen);

    return (
        <nav className="w-full">
            <div className="flex justify-between items-center gap-4 w-full h-20 lg:h-24 fixed top-0 left-0 z-50 bg-primary-900 px-4 sm:px-6 lg:px-8">
                <div className="flex-shrink-0">
                    <Link to="/" className="block">
                        <img src={Logo} alt="CPN Logo" className="w-32 sm:w-40 lg:w-44 h-auto" />
                    </Link>
                </div>
                
                <div className="flex-1 flex justify-end">
                    <ul className="hidden lg:flex items-center list-none gap-2 xl:gap-4">
                        {navBarItems.map((item) => (
                            <li key={item.title}>
                                <Link
                                    to={item.path}
                                    className={item.action === "primary"
                                        ? "inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-md bg-accent-400 px-4 py-2 text-sm font-bold text-primary-900 hover:bg-accent-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                                        : item.action === "secondary"
                                            ? "inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-md border border-white px-3 py-2 text-sm font-semibold text-white hover:bg-white hover:text-primary-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400"
                                            : "whitespace-nowrap px-2 py-2 text-sm font-medium text-white hover:text-accent-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"}
                                >
                                    {item.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
                
                {/* Only show toggle on mobile/tablet */}
                <div className="lg:hidden">
                    <button
                        type="button"
                        aria-label={openLink ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={openLink}
                        aria-controls="mobile-primary-navigation"
                        className="flex h-11 w-11 items-center justify-center text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400"
                        onClick={toggleBar}
                    >
                        {openLink ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
                    </button>
                </div>
            </div>
            
            {/* Mobile Menu Overlay */}
            {openLink && (
                <div className="lg:hidden fixed inset-x-0 top-20 z-40 bg-primary-900 shadow-xl" id="mobile-primary-navigation">
                    <ul className="mx-auto flex max-h-[calc(100vh-5rem)] flex-col gap-1 overflow-y-auto px-4 py-4 sm:px-6">
                        {navBarItems.map((item) => (
                            <li key={item.title}>
                                <Link
                                    to={item.path}
                                    className={item.action === "primary"
                                        ? "mt-2 flex min-h-12 items-center justify-center rounded-md bg-accent-400 px-4 py-3 font-bold text-primary-900 hover:bg-accent-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                                        : item.action === "secondary"
                                            ? "flex min-h-12 items-center justify-center rounded-md border border-white px-4 py-3 font-semibold text-white"
                                            : "flex min-h-12 items-center rounded-md px-4 py-3 font-medium text-white hover:bg-primary-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-400"}
                                    onClick={() => setOpenLink(false)}
                                >
                                    {item.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </nav>
    )
}

export default NavBar

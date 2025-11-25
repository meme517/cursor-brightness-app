import { useState } from 'react';
import { FaSun, FaMoon, FaBars, FaTimes } from 'react-icons/fa';

const NavBar = ({ sections, activeSection, onNavigate, darkMode, onToggleTheme }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleNavigate = (section) => {
        onNavigate(section);
        setIsMenuOpen(false);
    };

    return (
        <nav className="fixed top-0 w-full bg-black/80 dark:bg-slate-900/90 backdrop-blur-lg z-50">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold italic bg-gradient-to-r from-yellow-400 to-pink-500 bg-clip-text text-transparent">
                    TETERO Portfolio
                </h1>
                <div className="hidden md:flex space-x-6 items-center">
                    {sections.map((section) => (
                        <button
                            key={section}
                            onClick={() => handleNavigate(section)}
                            className={`capitalize hover:text-yellow-400 transition-colors ${activeSection === section ? 'text-yellow-400 border-b-2 border-yellow-400' : ''
                                }`}
                        >
                            {section}
                        </button>
                    ))}
                    <button
                        onClick={onToggleTheme}
                        className="ml-4 p-2 rounded-full bg-gray-700 hover:bg-gray-600 dark:bg-gray-600 dark:hover:bg-gray-500 transition-colors"
                        aria-label="Toggle dark mode"
                    >
                        {darkMode ? <FaSun className="text-yellow-400" /> : <FaMoon className="text-gray-200" />}
                    </button>
                </div>
                <button
                    className="md:hidden p-2 rounded-full bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-yellow-300"
                    onClick={() => setIsMenuOpen((prev) => !prev)}
                    aria-label="Toggle navigation menu"
                >
                    {isMenuOpen ? <FaTimes /> : <FaBars />}
                </button>
            </div>
            <div
                className={`md:hidden overflow-hidden transition-[max-height] duration-300 ${isMenuOpen ? 'max-h-96' : 'max-h-0'
                    }`}
            >
                <div className="flex flex-col space-y-4 px-6 pb-6 pt-2 bg-black/80 dark:bg-slate-900/90">
                    {sections.map((section) => (
                        <button
                            key={section}
                            onClick={() => handleNavigate(section)}
                            className={`text-left capitalize py-2 border-b border-white/10 hover:text-yellow-400 transition-colors ${activeSection === section ? 'text-yellow-400' : ''
                                }`}
                        >
                            {section}
                        </button>
                    ))}
                    <button
                        onClick={() => {
                            onToggleTheme();
                            setIsMenuOpen(false);
                        }}
                        className="self-start p-2 rounded-full bg-gray-700 hover:bg-gray-600 dark:bg-gray-600 dark:hover:bg-gray-500 transition-colors"
                        aria-label="Toggle dark mode"
                    >
                        {darkMode ? <FaSun className="text-yellow-400" /> : <FaMoon className="text-gray-200" />}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default NavBar;


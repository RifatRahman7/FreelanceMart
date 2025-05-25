import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const toggleMenu = () => setIsOpen(!isOpen);

    const centerLinks = [
        { name: 'Home', path: '/' },
        { name: 'Browse Tasks', path: '/browse-task' },
        { name: 'Add Task', path: '/add-task' },
        { name: 'My Posted Tasks', path: '/posted-task' },
    ];

    return (
        <nav className="bg-white shadow-md pop">
            <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">

                    {/* Logo - Left */}
                    <div className="flex items-center space-x-2 flex-shrink-0">
                        <img
                            src="https://i.ibb.co/SXKjtyLM/freelance-Mart-logo-title1.png"
                            alt="FreelanceMart Logo"
                            className="h-8 w-8"
                        />
                        <Link to="/" className="text-2xl font-bold text-blue-600">
                            FreelanceMart
                        </Link>
                    </div>

                    <div className="hidden md:flex space-x-6">
                        {centerLinks.map(link => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className="text-gray-800 font-semibold hover:text-blue-600 transition duration-200"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    <div className="hidden md:flex">
                        <Link
                            to="/login"
                            className="text-gray-800 font-semibold hover:text-blue-600 transition duration-200"
                        >
                            Login/Signup
                        </Link>
                    </div>

                    <div className="md:hidden">
                        <button onClick={toggleMenu} className="text-gray-700 focus:outline-none">
                            {isOpen ? <X size={26} /> : <Menu size={26} />}
                        </button>
                    </div>
                </div>
            </div>

            <div
                className={`md:hidden bg-white px-4 pb-4 space-y-2 transform transition-all duration-300 ease-in-out origin-top ${isOpen ? 'scale-y-100 opacity-100 max-h-[500px]' : 'scale-y-0 opacity-0 max-h-0 overflow-hidden'
                    }`}
            >
                {[...centerLinks, { name: 'Login/Signup', path: '/login' }].map(link => (
                    <Link
                        key={link.name}
                        to={link.path}
                        onClick={() => setIsOpen(false)}
                        className="block text-gray-800 font-semibold hover:text-blue-600 transition duration-200"
                    >
                        {link.name}
                    </Link>
                ))}
            </div>
        </nav>
    );
};

export default Navbar;

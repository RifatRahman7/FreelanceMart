import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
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

    const linkClass = ({ isActive }) =>
        isActive
            ? "text-blue-600 font-semibold"
            : "text-gray-800 font-semibold hover:text-blue-600 transition duration-200";

    return (
        <nav className="bg-white shadow-md pop  sticky top-0 z-50">
            <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">

                    <div className="flex items-center space-x-2 flex-shrink-0">
                        <img
                            src="https://i.ibb.co/SXKjtyLM/freelance-Mart-logo-title1.png"
                            alt="FreelanceMart Logo"
                            className="h-8 w-8"
                        />
                        <NavLink to="/" className="text-2xl font-bold text-blue-600">
                            FreelanceMart
                        </NavLink>
                    </div>

                    <div className="hidden md:flex space-x-6">
                        {centerLinks.map(link => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                className={linkClass}
                                end={link.path === '/'}
                            >
                                {link.name}
                            </NavLink>
                        ))}
                    </div>

                    <div className="hidden md:flex">
                        <NavLink
                            to="/register"
                            className={linkClass}
                        >
                            Register
                        </NavLink>
                    </div>

                    <div className="md:hidden">
                        <button onClick={toggleMenu} className="text-gray-700 focus:outline-none">
                            {isOpen ? <X size={26} /> : <Menu size={26} />}
                        </button>
                    </div>
                </div>
            </div>

            <div
                className={`md:hidden flex flex-col items-start bg-white px-4 pb-4 space-y-2 transform transition-all duration-300 ease-in-out origin-top ${isOpen ? 'scale-y-100 opacity-100 max-h-[500px]' : 'scale-y-0 opacity-0 max-h-0 overflow-hidden'
                    }`}
            >
                {[...centerLinks, { name: 'Register', path: '/register' }].map(link => (
                    <NavLink
                        key={link.name}
                        to={link.path}
                        onClick={() => setIsOpen(false)}
                        className={linkClass}
                        end={link.path === '/'}
                    >
                        {link.name}
                    </NavLink>
                ))}
            </div>
        </nav>
    );
};

export default Navbar;
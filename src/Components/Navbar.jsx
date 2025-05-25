import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Browse Tasks', path: '/browse-tasks' },
    { name: 'Add Task', path: '/add-task' }, // Protected
    { name: 'My Posted Tasks', path: '/my-posted-tasks' }, // Protected
    { name: 'Login/Signup', path: '/login' },
  ];

  return (
    <nav className="bg-white shadow-md pop">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <img src="https://i.ibb.co/SXKjtyLM/freelance-Mart-logo-title1.png" alt="FreelanceMart Logo" className="h-8 w-8" />
            <Link to="/" className="text-2xl font-bold text-blue-600">FreelanceMart</Link>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-6">
            {navLinks.map(link => (
              <Link
                key={link.name}
                to={link.path}
                className="text-gray-800 font-semibold hover:text-blue-600 transition duration-200"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Hamburger */}
          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-gray-700 focus:outline-none">
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      <div
        className={`md:hidden bg-white px-4 pb-4 space-y-2 transform transition-all duration-300 ease-in-out origin-top ${
          isOpen ? 'scale-y-100 opacity-100 max-h-[500px]' : 'scale-y-0 opacity-0 max-h-0 overflow-hidden'
        }`}
      >
        {navLinks.map(link => (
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

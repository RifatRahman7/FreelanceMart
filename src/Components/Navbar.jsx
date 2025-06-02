import React, { useState, useContext } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AuthContext } from '../Provider/AuthProvider';
import ModeButton from './ModeButton';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const toggleMenu = () => setIsOpen(!isOpen);

    const location = useLocation();
    const navigate = useNavigate();
    const { user, logOut } = useContext(AuthContext);

    const isOnRegisterPage = location.pathname === '/register';
    const isOnLoginPage = location.pathname === '/login';
    const profileLogo = "https://i.ibb.co.com/4gTFtrbh/notenest.png";

    const centerLinks = [
        { name: 'Home', path: '/' },
        { name: 'Browse Tasks', path: '/browse-task' },
        { name: 'Add Task', path: '/add-task' },
        { name: 'My Posted Tasks', path: '/posted-task' },
    ];

    const linkClass = ({ isActive }) =>
        isActive
            ? "text-blue-600 font-semibold"
            : "text-gray-800 font-semibold hover:text-blue-600 transition duration-200 dark:text-white dark:hover:text-blue-400";

    const handleLogout = async () => {
        try {
            await logOut();
            navigate('/login');
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    return (
        <nav className="bg-white shadow-md pop sticky top-0 z-50 dark:bg-gray-900">
            <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center space-x-2 flex-shrink-0">
                        <img
                            src="https://i.ibb.co/SXKjtyLM/freelance-Mart-logo-title1.png"
                            alt="FreelanceMart Logo"
                            className="h-8 w-8"
                        />
                        <NavLink to="/" className="text-2xl font-bold text-blue-600 dark:text-blue-400">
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

                    <div className="hidden md:flex items-center space-x-4 relative">
                        {/* Theme Toggle Button */}
                        <ModeButton />

                        {user ? (
                            <div className="relative group">
                                <img
                                    src={user.photoURL || profileLogo}
                                    alt="Profile"
                                    className="w-9 h-9 rounded-full border-2 border-blue-500 cursor-pointer"
                                />
                                <div className="absolute right-0 w-50 bg-white dark:bg-gray-800 rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-50">
                                    <div className="px-4 bg-amber-500 rounded-md py-2 text-white font-semibold">
                                        {user.displayName || 'Anonymous'}
                                    </div>
                                    <button
                                        onClick={handleLogout}
                                        className="w-full text-left px-4 py-2 mt-1 text-sm bg-red-500 text-white rounded-md hover:bg-red-600 transition duration-200"
                                    >
                                        Sign Out
                                    </button>
                                </div>
                            </div>
                        ) : isOnRegisterPage ? (
                            <NavLink to="/login" className={linkClass}>
                                Login
                            </NavLink>
                        ) : isOnLoginPage ? (
                            <NavLink to="/register" className={linkClass}>
                                Register
                            </NavLink>
                        ) : (
                            <NavLink to="/register" className={linkClass}>
                                Register
                            </NavLink>
                        )}
                    </div>

                    {/* Mobile menu toggle */}
                    <div className="md:hidden">
                        <button onClick={toggleMenu} className="text-gray-700 dark:text-white focus:outline-none">
                            {isOpen ? <X size={26} /> : <Menu size={26} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            <div
                className={`md:hidden flex flex-col items-start bg-white dark:bg-gray-900 px-4 pb-4 space-y-2 transform transition-all duration-300 ease-in-out origin-top ${isOpen ? 'scale-y-100 opacity-100 max-h-[500px]' : 'scale-y-0 opacity-0 max-h-0 overflow-hidden'
                    }`}
            >
                {centerLinks.map(link => (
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

                {user ? (
                    <>
                        <NavLink to="/" onClick={() => setIsOpen(false)}>
                            <img
                                src={user.photoURL || profileLogo}
                                alt="Profile"
                                className="w-10 h-10 rounded-full border-2 border-blue-500 mt-2"
                            />
                        </NavLink>
                        <button
                            onClick={() => {
                                handleLogout();
                                setIsOpen(false);
                            }}
                            className="text-sm font-medium bg-red-600 text-white px-3 py-1.5 rounded-md hover:bg-red-700 transition duration-200"
                        >
                            Sign Out
                        </button>
                    </>
                ) : isOnRegisterPage ? (
                    <NavLink to="/login" onClick={() => setIsOpen(false)} className={linkClass}>
                        Login
                    </NavLink>
                ) : isOnLoginPage ? (
                    <NavLink to="/register" onClick={() => setIsOpen(false)} className={linkClass}>
                        Register
                    </NavLink>
                ) : (
                    <NavLink to="/register" onClick={() => setIsOpen(false)} className={linkClass}>
                        Register
                    </NavLink>
                )}
            </div>
        </nav>
    );
};

export default Navbar;

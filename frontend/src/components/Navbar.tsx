import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { isAuthenticated, user, logout } = useAuth();
    const { isDark, toggleTheme } = useTheme();
    const location = useLocation();

    const isActive = (path: string) => location.pathname === path;

    return (
        <nav className="bg-white dark:bg-dark-200 shadow-sm dark:shadow-dark-400/20 fixed w-full z-50 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center space-x-2">
                            <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-800 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-lg">
                                    M
                                </span>
                            </div>
                            <span className="text-xl font-bold text-gray-900 dark:text-white">
                                MdqAi
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link
                            to="/"
                            className={`${
                                isActive("/")
                                    ? "text-primary-500"
                                    : "text-gray-600 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400"
                            } transition-colors font-medium`}
                        >
                            Home
                        </Link>
                        <Link
                            to="/services"
                            className={`${
                                isActive("/services")
                                    ? "text-primary-500"
                                    : "text-gray-600 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400"
                            } transition-colors font-medium`}
                        >
                            Services
                        </Link>
                        <Link
                            to="/pricing"
                            className={`${
                                isActive("/pricing")
                                    ? "text-primary-500"
                                    : "text-gray-600 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400"
                            } transition-colors font-medium`}
                        >
                            Pricing
                        </Link>
                        <Link
                            to="/about"
                            className={`${
                                isActive("/about")
                                    ? "text-primary-500"
                                    : "text-gray-600 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400"
                            } transition-colors font-medium`}
                        >
                            About
                        </Link>
                        <Link
                            to="/contact"
                            className={`${
                                isActive("/contact")
                                    ? "text-primary-500"
                                    : "text-gray-600 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400"
                            } transition-colors font-medium`}
                        >
                            Contact
                        </Link>

                        {/* Theme Toggle */}
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-lg bg-gray-100 dark:bg-dark-100 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-dark-50 transition-colors"
                            aria-label="Toggle theme"
                        >
                            {isDark ? (
                                <svg
                                    className="w-5 h-5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                                    />
                                </svg>
                            ) : (
                                <svg
                                    className="w-5 h-5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                                    />
                                </svg>
                            )}
                        </button>

                        {isAuthenticated ? (
                            <div className="flex items-center space-x-4">
                                <span className="text-gray-600 dark:text-gray-300 text-sm">
                                    Hi, {user?.name}
                                </span>
                                <button
                                    onClick={logout}
                                    className="text-gray-600 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400 transition-colors font-medium"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <Link
                                to="/login"
                                className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors font-medium"
                            >
                                Login
                            </Link>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center space-x-2">
                        {/* Theme Toggle Mobile */}
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-lg bg-gray-100 dark:bg-dark-100 text-gray-600 dark:text-gray-300"
                            aria-label="Toggle theme"
                        >
                            {isDark ? (
                                <svg
                                    className="w-5 h-5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                                    />
                                </svg>
                            ) : (
                                <svg
                                    className="w-5 h-5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                                    />
                                </svg>
                            )}
                        </button>

                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white focus:outline-none"
                        >
                            <svg
                                className="h-6 w-6"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                {isOpen ? (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                ) : (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="md:hidden bg-white dark:bg-dark-200 border-t dark:border-dark-100">
                    <div className="px-4 py-4 space-y-3">
                        <Link
                            to="/"
                            onClick={() => setIsOpen(false)}
                            className="block text-gray-600 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400 font-medium"
                        >
                            Home
                        </Link>
                        <Link
                            to="/services"
                            onClick={() => setIsOpen(false)}
                            className="block text-gray-600 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400 font-medium"
                        >
                            Services
                        </Link>
                        <Link
                            to="/pricing"
                            onClick={() => setIsOpen(false)}
                            className="block text-gray-600 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400 font-medium"
                        >
                            Pricing
                        </Link>
                        <Link
                            to="/about"
                            onClick={() => setIsOpen(false)}
                            className="block text-gray-600 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400 font-medium"
                        >
                            About
                        </Link>
                        <Link
                            to="/contact"
                            onClick={() => setIsOpen(false)}
                            className="block text-gray-600 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400 font-medium"
                        >
                            Contact
                        </Link>
                        {isAuthenticated ? (
                            <>
                                <span className="block text-gray-500 dark:text-gray-400 text-sm">
                                    Logged in as {user?.name}
                                </span>
                                <button
                                    onClick={() => {
                                        logout();
                                        setIsOpen(false);
                                    }}
                                    className="block text-gray-600 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400 font-medium"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <Link
                                to="/login"
                                onClick={() => setIsOpen(false)}
                                className="block bg-primary-600 text-white px-4 py-2 rounded-lg text-center font-medium"
                            >
                                Login
                            </Link>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;

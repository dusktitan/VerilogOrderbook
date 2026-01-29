import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Cpu, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NavItem = ({ to, children, onClick }) => (
    <NavLink
        to={to}
        onClick={onClick}
        className={({ isActive }) =>
            `relative px-3 py-2 text-sm font-medium transition-colors duration-200 ${isActive
                ? 'text-blue-600'
                : 'text-slate-600 hover:text-slate-900 '
            }`
        }
    >
        {({ isActive }) => (
            <>
                {children}
                {isActive && (
                    <motion.div
                        layoutId="navbar-indicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"
                        initial={false}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                )}
            </>
        )}
    </NavLink>
);

const MobileNavItem = ({ to, children, onClick }) => (
    <NavLink
        to={to}
        onClick={onClick}
        className={({ isActive }) =>
            `block px-4 py-3 text-base font-medium border-l-2 transition-colors duration-200 ${isActive
                ? 'border-blue-600 text-blue-700 bg-blue-50'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`
        }
    >
        {children}
    </NavLink>
);

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex">
                        <div className="flex-shrink-0 flex items-center">
                            <NavLink to="/" className="flex items-center space-x-2 text-slate-900 font-bold text-lg">
                                <Cpu className="h-6 w-6 text-blue-600" />
                                <span className="tracking-tight">CSE<span className="text-slate-400">Project</span></span>
                            </NavLink>
                        </div>
                    </div>

                    <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                        <NavItem to="/">About</NavItem>
                        <NavItem to="/blog">Log</NavItem>
                        <NavItem to="/meetings">Meetings</NavItem>
                        <NavItem to="/gallery">Gallery</NavItem>
                        <NavItem to="/contact">Contact</NavItem>
                    </div>

                    <div className="-mr-2 flex items-center sm:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
                        >
                            <span className="sr-only">Open main menu</span>
                            {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="sm:hidden overflow-hidden border-b border-slate-200 bg-white"
                    >
                        <div className="pt-2 pb-3 space-y-1">
                            <MobileNavItem to="/" onClick={() => setIsOpen(false)}>About</MobileNavItem>
                            <MobileNavItem to="/blog" onClick={() => setIsOpen(false)}>Weekly Log</MobileNavItem>
                            <MobileNavItem to="/meetings" onClick={() => setIsOpen(false)}>Meetings</MobileNavItem>
                            <MobileNavItem to="/gallery" onClick={() => setIsOpen(false)}>Gallery</MobileNavItem>
                            <MobileNavItem to="/contact" onClick={() => setIsOpen(false)}>Contact</MobileNavItem>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}

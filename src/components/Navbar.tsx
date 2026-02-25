import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Logo, Button } from './ui';
import { cn } from '../lib/utils';

export const Navbar = ({ onConsultClick }: { onConsultClick: () => void }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { label: 'Home', path: '/' },
        { label: 'About', path: '/about' },
        { label: 'Services', path: '/services' },
        { label: 'Franchise', path: '/franchise' },
        { label: 'Career', path: '/career' },
        { label: 'Clinics', path: '/clinics' },
        { label: 'Contact', path: '/contact' },
    ];

    const activePath = location.pathname;
    const isDarkNavbar = isScrolled || activePath !== '/';

    return (
        <nav className={cn(
            "fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6",
            isDarkNavbar ? "py-3 bg-white/80 backdrop-blur-xl shadow-xl border-b border-white/20" : "py-6 bg-transparent"
        )}>
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <Logo
                    onClick={() => { navigate('/'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    light={!isDarkNavbar}
                    className={cn("transition-all", !isDarkNavbar && "drop-shadow-xl")}
                />

                <div className={cn(
                    "hidden lg:flex items-center gap-1 p-1 rounded-full transition-all duration-500",
                    isDarkNavbar ? "bg-charcoal/5" : "bg-white/10 backdrop-blur-md border border-white/10"
                )}>
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            onClick={() => {
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className={cn(
                                "px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all relative",
                                activePath === link.path
                                    ? "text-white"
                                    : isDarkNavbar ? "text-charcoal hover:text-primary" : "text-white hover:text-primary drop-shadow-md"
                            )}
                        >
                            {activePath === link.path && (
                                <motion.div
                                    layoutId="nav-pill"
                                    className="absolute inset-0 bg-primary rounded-full -z-10"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                            {link.label}
                        </Link>
                    ))}
                </div>

                <div className="hidden lg:flex items-center gap-3">
                    <Button
                        variant="ghost"
                        className={cn(
                            "py-2 px-4 text-[10px] uppercase tracking-tighter transition-all",
                            !isDarkNavbar ? "text-white hover:text-white/70 drop-shadow-md" : "text-charcoal hover:text-primary"
                        )}
                        showArrow={false}
                        onClick={onConsultClick}
                    >
                        Get Free Consultation
                    </Button>
                    <Button
                        variant="outline"
                        className={cn(
                            "py-2 px-4 text-[10px] uppercase tracking-tighter transition-all",
                            !isDarkNavbar
                                ? "border-white text-white hover:bg-white hover:text-charcoal drop-shadow-md"
                                : "border-charcoal text-charcoal hover:bg-charcoal hover:text-white"
                        )}
                        showArrow={false}
                        onClick={() => navigate('/contact')}
                    >
                        Book Appointment
                    </Button>
                    <Button variant="primary" className="py-2 px-4 text-[10px] uppercase tracking-tighter bg-primary shadow-lg shadow-primary/20" onClick={() => navigate('/franchise')}>
                        Become a Franchise
                    </Button>
                </div>

                <button
                    className={cn(
                        "lg:hidden p-2 rounded-full transition-colors",
                        isDarkNavbar ? "bg-charcoal/5 text-charcoal" : "bg-white/10 text-white backdrop-blur-md"
                    )}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 w-full bg-white shadow-xl p-6 lg:hidden flex flex-col gap-4"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                onClick={() => {
                                    setIsMobileMenuOpen(false);
                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}
                                className={cn(
                                    "text-left py-3 px-4 rounded-xl text-sm font-bold uppercase tracking-widest",
                                    activePath === link.path ? "bg-primary text-white" : "hover:bg-charcoal/5"
                                )}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <div className="grid grid-cols-1 gap-3 mt-4">
                            <Button variant="primary" className="w-full justify-center py-4 bg-primary animate-pulse" onClick={() => { navigate('/franchise'); setIsMobileMenuOpen(false); }}>Become a Franchise</Button>
                            <Button variant="outline" className="w-full justify-center py-4" showArrow={false} onClick={() => { navigate('/contact'); setIsMobileMenuOpen(false); }}>Book Appointment</Button>
                            <Button variant="ghost" className="w-full justify-center py-4" showArrow={false} onClick={() => { onConsultClick(); setIsMobileMenuOpen(false); }}>Get Free Consultation</Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

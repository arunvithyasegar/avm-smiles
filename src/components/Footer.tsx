import React from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter, Youtube, Linkedin } from 'lucide-react';
import { Logo } from './ui';
import { useNavigate } from 'react-router-dom';

export const Footer = () => {
    const navigate = useNavigate();

    return (
        <footer className="bg-charcoal text-white pt-16 md:pt-32 pb-10 px-5 md:px-6">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-16 mb-12 md:mb-32">
                    <div className="lg:col-span-4">
                        <Logo onClick={() => navigate('/')} className="mb-12" />
                        <p className="text-white/40 text-sm leading-relaxed max-w-xs mb-6">
                            Innovators in dentistry and patient care. India's most trusted dental chain with 500+ clinics across 50+ cities.
                        </p>
                        <p className="text-white/20 text-xs leading-relaxed max-w-xs mb-12">
                            Owned by Dr. A Velumani (Founder, Thyrocare). Promoted by Dr. Kunal Shet & Dr. Riddhi Rathi Shet.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" title="Instagram" aria-label="Instagram" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all">
                                <Instagram className="w-4 h-4" />
                            </a>
                            <a href="#" title="Facebook" aria-label="Facebook" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all">
                                <Facebook className="w-4 h-4" />
                            </a>
                            <a href="#" title="Twitter" aria-label="Twitter" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all">
                                <Twitter className="w-4 h-4" />
                            </a>
                            <a href="#" title="YouTube" aria-label="YouTube" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all">
                                <Youtube className="w-4 h-4" />
                            </a>
                            <a href="#" title="LinkedIn" aria-label="LinkedIn" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all">
                                <Linkedin className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    <div className="lg:col-span-2">
                        <h4 className="text-[10px] uppercase tracking-widest font-bold text-white/40 mb-8">Navigation</h4>
                        <ul className="space-y-4">
                            {[
                                { name: 'Home', path: '/' },
                                { name: 'About', path: '/about' },
                                { name: 'Services', path: '/services' },
                                { name: 'Franchise', path: '/franchise' },
                                { name: 'Career', path: '/career' },
                                { name: 'Clinics', path: '/clinics' },
                                { name: 'Contact', path: '/contact' },
                            ].map((item) => (
                                <li key={item.name}>
                                    <button
                                        onClick={() => { navigate(item.path); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                                        className="text-sm text-white/60 hover:text-primary transition-colors"
                                    >
                                        {item.name}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-3">
                        <h4 className="text-[10px] uppercase tracking-widest font-bold text-white/40 mb-8">Top Clinic Cities</h4>
                        <ul className="space-y-4 text-sm text-white/60">
                            <li>Mumbai (Andheri, Powai, Malad, Thane)</li>
                            <li>Bengaluru (Koramangala, BTM, Whitefield)</li>
                            <li>Coimbatore (RS Puram, Vadavalli)</li>
                            <li>Delhi NCR (Gurgaon, Noida)</li>
                            <li>Chennai (T. Nagar, Anna Nagar)</li>
                            <li>Hyderabad (Banjara Hills, HITEC)</li>
                            <li className="text-primary text-xs font-bold">+ 44 more cities</li>
                        </ul>
                    </div>

                    <div className="lg:col-span-3">
                        <h4 className="text-[10px] uppercase tracking-widest font-bold text-white/40 mb-8">Contact</h4>
                        <div className="space-y-6 mb-10">
                            <div className="flex items-center gap-4">
                                <Phone className="w-4 h-4 text-primary" />
                                <span className="text-sm font-bold">(+91) 7892930467</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <Mail className="w-4 h-4 text-primary" />
                                <span className="text-sm">info@avmsmiles.in</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <MapPin className="w-4 h-4 text-primary" />
                                <span className="text-sm text-white/60">HQ: Mumbai, India</span>
                            </div>
                        </div>
                        <h4 className="text-[10px] uppercase tracking-widest font-bold text-white/40 mb-4">Working Hours</h4>
                        <div className="space-y-2 text-sm text-white/40">
                            <p>Mon - Fri: 8:00 AM - 6:00 PM</p>
                            <p>Saturday: 8:00 AM - 2:00 PM</p>
                            <p>Sunday: Closed</p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest font-bold text-white/20">
                    <p>© 2026 Flexalign Private Limited. All rights reserved.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">Sitemap</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

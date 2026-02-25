import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    Plus, Minus, Check, Star, Phone, Globe, ShieldCheck, Zap,
    Heart, Users, Award, Briefcase, Search
} from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { useNavigate } from 'react-router-dom';
import { Button, SectionHeading } from './ui';
import { cn } from '../lib/utils';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export const AboutSection = () => {
    const navigate = useNavigate();

    const pillars = [
        {
            label: 'OUR VISION',
            text: 'To redefine modern dentistry by creating inspiring, sustainable, and functional spaces that shape the future of oral health.',
            border: 'border-primary/20 hover:border-primary/70',
            glow: 'from-primary/10 to-transparent',
        },
        {
            label: 'OUR MISSION',
            text: 'To deliver innovative, patient-focused dental solutions that blend aesthetics, efficiency, and environmental responsibility.',
            border: 'border-neon/20 hover:border-neon/70',
            glow: 'from-neon/8 to-transparent',
        },
        {
            label: 'CORE VALUE',
            text: 'Innovation, sustainability, excellence, and collaboration in every treatment — ensuring timeless results and meaningful impact.',
            border: 'border-secondary/20 hover:border-secondary/70',
            glow: 'from-secondary/15 to-transparent',
        },
    ];

    return (
        <section className="section-padding bg-deep relative overflow-hidden">
            {/* Cyber grid + ambient glows */}
            <div className="absolute inset-0 cyber-grid opacity-20" />
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/8 rounded-full blur-[160px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-neon/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="mb-14">
                    <span className="cyber-badge mb-5 inline-block">About Us</span>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
                        <h2 className="display-text text-4xl md:text-6xl text-white leading-tight">
                            SHAPING THE<br />
                            <span className="text-transparent bg-clip-text hero-headline-gradient">FUTURE</span> OF<br />
                            DENTISTRY
                        </h2>
                        <p className="text-white/40 text-sm leading-relaxed max-w-md">
                            At AVM Smiles, we believe dental care is more than just treating teeth — it is about crafting experiences, fostering connections, and leaving a lasting impact.
                        </p>
                    </div>
                </div>

                {/* Pillar cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5 mb-px">
                    {pillars.map((p, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className={cn(
                                'group relative bg-deep p-8 border-t-2 transition-all duration-500 cursor-default',
                                p.border
                            )}
                        >
                            <div className={cn('absolute inset-0 bg-gradient-to-b opacity-0 group-hover:opacity-100 transition-opacity duration-500', p.glow)} />
                            <span className="text-[9px] font-mono font-bold tracking-[0.25em] text-white/30 mb-6 block relative z-10">{p.label}</span>
                            <p className="text-white/60 text-sm leading-relaxed relative z-10">{p.text}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Image + stats mosaic */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-px bg-white/5 mb-12">
                    <div className="lg:col-span-4 overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1000&auto=format&fit=crop"
                            alt="Dental Interior"
                            className="w-full h-64 lg:h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
                            referrerPolicy="no-referrer"
                        />
                    </div>
                    <div className="lg:col-span-4 overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=1000&auto=format&fit=crop"
                            alt="Modern Equipment"
                            className="w-full h-64 lg:h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
                            referrerPolicy="no-referrer"
                        />
                    </div>
                    <div className="lg:col-span-4 bg-charcoal p-8 flex flex-col justify-between min-h-64">
                        <div className="space-y-6">
                            {[
                                { v: '500+', l: 'Clinics Across India' },
                                { v: '98%', l: 'Patient Satisfaction' },
                                { v: '20+', l: 'Years of Excellence' },
                            ].map((s, i) => (
                                <div key={i} className="border-l-2 border-primary/40 pl-4">
                                    <div className="text-3xl font-display font-medium text-white">{s.v}</div>
                                    <div className="text-[9px] font-mono text-white/30 uppercase tracking-[0.2em]">{s.l}</div>
                                </div>
                            ))}
                        </div>
                        <div className="flex gap-3 flex-wrap mt-6">
                            <Button variant="secondary" showArrow={false} className="text-xs" onClick={() => { navigate('/about'); window.scrollTo(0, 0); }}>About Us</Button>
                            <Button variant="outline" showArrow={false} className="border-white/20 text-white text-xs" onClick={() => { navigate('/services'); window.scrollTo(0, 0); }}>Services</Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export const ServicesGrid = ({ limit }: { limit?: number }) => {
    const navigate = useNavigate();
    const services = [
        { name: "Invisible Aligners", desc: "Straighten your teeth discreetly with clear, removable aligners.", icon: Zap, image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?q=80&w=1000&auto=format&fit=crop", tag: "COSMETIC" },
        { name: "Dental Implants", desc: "Permanent, natural-looking solutions for missing teeth.", icon: ShieldCheck, image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=1000&auto=format&fit=crop", tag: "RESTORATIVE" },
        { name: "Smile Design", desc: "Comprehensive cosmetic treatments for your perfect smile.", icon: Heart, image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=1000&auto=format&fit=crop", tag: "COSMETIC" },
        { name: "Root Canal", desc: "Painless, high-precision treatments to save your natural teeth.", icon: Zap, image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1000&auto=format&fit=crop", tag: "PRECISION" },
        { name: "Orthodontics", desc: "Expert corrective treatments for misaligned teeth and jaws.", icon: Users, image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1000&auto=format&fit=crop", tag: "ALIGNMENT" },
        { name: "Pediatric Care", desc: "Gentle, friendly dental care specifically for children.", icon: Award, image: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=1000&auto=format&fit=crop", tag: "FAMILY" },
    ];

    const displayServices = limit ? services.slice(0, limit) : services;

    return (
        <section className="section-padding bg-charcoal relative overflow-hidden">
            <div className="absolute inset-0 cyber-grid opacity-20" />
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 gap-8">
                    <div>
                        <span className="cyber-badge mb-4 inline-block">Our Services</span>
                        <h2 className="display-text text-4xl md:text-6xl text-white leading-tight">
                            PRECISION<br />
                            <span className="text-transparent bg-clip-text hero-headline-gradient">TREATMENTS</span>
                        </h2>
                    </div>
                    <Button variant="outline" className="border-white/20 text-white hover:bg-white hover:text-charcoal flex-shrink-0" onClick={() => { navigate('/services'); window.scrollTo(0, 0); }}>All Services →</Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
                    {displayServices.map((service, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.08 }}
                            className="group cursor-pointer bg-charcoal relative overflow-hidden p-8"
                            onClick={() => { navigate('/services'); window.scrollTo(0, 0); }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/10 group-hover:to-neon/5 transition-all duration-500" />
                            <div className="absolute top-0 left-0 w-0 group-hover:w-full h-[1px] bg-gradient-to-r from-primary to-neon transition-all duration-500" />

                            <div className="aspect-video overflow-hidden mb-6 relative">
                                <img
                                    src={service.image}
                                    alt={service.name}
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                                    referrerPolicy="no-referrer"
                                />
                                <span className="absolute top-3 left-3 text-[8px] font-mono font-bold tracking-[0.2em] text-neon border border-neon/30 bg-black/60 backdrop-blur-sm px-2 py-1">
                                    {service.tag}
                                </span>
                            </div>

                            <div className="w-8 h-8 border border-white/10 group-hover:border-primary/50 flex items-center justify-center mb-4 transition-colors duration-300">
                                <service.icon className="w-4 h-4 text-white/40 group-hover:text-primary transition-colors duration-300" />
                            </div>

                            <h3 className="text-base font-display font-medium uppercase tracking-tight text-white mb-2 group-hover:text-primary transition-colors duration-300">{service.name}</h3>
                            <p className="text-white/40 text-xs leading-relaxed">{service.desc}</p>

                            <div className="absolute bottom-0 left-0 w-0 group-hover:w-full h-[1px] bg-gradient-to-r from-neon to-primary transition-all duration-500 delay-100" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export const ContactSection = () => {
    return (
        <section className="bg-charcoal text-white overflow-hidden relative" id="contact">
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                <img
                    src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2000&auto=format&fit=crop"
                    alt="Contact Background"
                    className="w-full h-full object-cover grayscale"
                    referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-charcoal/80" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 relative z-10 max-w-7xl mx-auto">
                <div className="p-12 md:p-24 flex flex-col justify-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                    >
                        <h2 className="display-text text-6xl md:text-[80px] mb-8">LET'S <br /> TALK!</h2>
                        <p className="text-white/40 text-lg max-w-md mb-12">
                            Ready to take the first step toward realizing your dream smile? Contact us today for a consultation and let's turn your vision into a reality.
                        </p>
                    </motion.div>
                </div>

                <div className="bg-white/5 p-8 md:p-16 border-l border-white/10 backdrop-blur-sm relative">
                    <div className="w-full max-w-lg mx-auto">
                        <h3 className="display-text text-3xl mb-8">Get in Touch with AVMSmiles</h3>
                        <form className="space-y-4">
                            <div>
                                <label className="text-[10px] uppercase font-bold tracking-widest text-white/40 mb-2 block">Full Name</label>
                                <input type="text" placeholder="Enter your full name" className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 outline-none focus:border-primary transition-colors text-sm" />
                            </div>
                            <div>
                                <label className="text-[10px] uppercase font-bold tracking-widest text-white/40 mb-2 block">Mobile Number (WhatsApp preferred)</label>
                                <input type="tel" placeholder="+91 XXXXX XXXXX" className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 outline-none focus:border-primary transition-colors text-sm" />
                            </div>
                            <div>
                                <label className="text-[10px] uppercase font-bold tracking-widest text-white/40 mb-2 block">Email Address</label>
                                <input type="email" placeholder="you@example.com" className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 outline-none focus:border-primary transition-colors text-sm" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-[10px] uppercase font-bold tracking-widest text-white/40 mb-2 block">City / Area</label>
                                    <input type="text" placeholder="e.g. Andheri, Mumbai" className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 outline-none focus:border-primary transition-colors text-sm" />
                                </div>
                                <div>
                                    <label className="text-[10px] uppercase font-bold tracking-widest text-white/40 mb-2 block">PIN Code</label>
                                    <input type="text" placeholder="PIN Code" className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 outline-none focus:border-primary transition-colors text-sm" />
                                </div>
                            </div>
                            <div>
                                <label className="text-[10px] uppercase font-bold tracking-widest text-white/40 mb-2 block">I'm reaching out about</label>
                                <select title="I'm reaching out about" className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 outline-none focus:border-primary transition-colors text-sm appearance-none cursor-pointer">
                                    <option className="bg-charcoal text-white">Booking a dental appointment</option>
                                    <option className="bg-charcoal text-white">Franchise Enquiry</option>
                                    <option className="bg-charcoal text-white">Careers</option>
                                    <option className="bg-charcoal text-white">General Support</option>
                                </select>
                            </div>
                            <div className="flex items-start gap-4 pt-4 pb-6">
                                <input type="checkbox" id="terms" className="mt-1 w-4 h-4 accent-primary rounded cursor-pointer shrink-0" />
                                <label htmlFor="terms" className="text-xs text-white/60 leading-relaxed cursor-pointer pr-4">
                                    I agree to be contacted by AVMSmiles regarding my enquiry and accept the Terms & Privacy Policy.
                                </label>
                            </div>
                            <Button variant="primary" className="w-full justify-center py-5">Submit</Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export const FAQSection = () => {
    const [openIdx, setOpenIdx] = useState<number | null>(0);
    const faqs = [
        { q: "How often should I visit the dentist for regular check-ups?", a: "We generally recommend a visit every 6 months for a routine check-up and professional cleaning to maintain optimal oral health." },
        { q: "What payment options do you accept?", a: "We accept all major credit/debit cards, UPI, net banking, and offer flexible EMI options for advanced treatments." },
        { q: "How can I schedule an appointment with your clinic?", a: "You can schedule an appointment directly through our website, by calling our central helpline at (+91) 7892930467, or by visiting any of our 500+ clinics across 50+ cities in India." },
        { q: "What makes AVMSmiles different from other clinics?", a: "AVMSmiles is mentored by industry leaders and operated using Cloud and AI to ensure standardised quality care at affordable costs across all locations." },
    ];

    return (
        <section className="section-padding bg-off-white">
            <div className="max-w-4xl mx-auto">
                <h2 className="display-text text-5xl md:text-7xl mb-16 text-center">ANSWERS TO YOUR <br /> DENTAL QUESTIONS</h2>
                <div className="space-y-4">
                    {faqs.map((faq, idx) => (
                        <motion.div
                            key={idx}
                            className="bg-white rounded-[30px] overflow-hidden shadow-sm"
                            onViewportEnter={() => setOpenIdx(idx)}
                            viewport={{ margin: "-45% 0px -45% 0px", amount: "some" }}
                        >
                            <button
                                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                                className="w-full p-8 flex justify-between items-center text-left group"
                            >
                                <span className="font-display text-xl group-hover:text-primary transition-colors">{faq.q}</span>
                                {openIdx === idx ? <Minus className="w-6 h-6 text-primary" /> : <Plus className="w-6 h-6" />}
                            </button>
                            <AnimatePresence>
                                {openIdx === idx && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <p className="px-8 pb-8 text-charcoal/60 leading-relaxed">{faq.a}</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

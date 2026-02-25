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
    return (
        <section className="section-padding bg-off-white">
            <div className="max-w-7xl mx-auto">
                <SectionHeading
                    subtitle="About Us"
                    title="Shaping the Future of Dentistry with Innovation, Precision, and Timeless Design"
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-32">
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Our Vision</h3>
                        <p className="text-charcoal/60 text-sm leading-relaxed">
                            To redefine modern dentistry by creating inspiring, sustainable, and functional spaces that shape the future of oral health.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Our Mission</h3>
                        <p className="text-charcoal/60 text-sm leading-relaxed">
                            To deliver innovative, patient-focused dental solutions that blend aesthetics, efficiency, and environmental responsibility.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Core Value</h3>
                        <p className="text-charcoal/60 text-sm leading-relaxed">
                            To uphold innovation, sustainability, excellence, and collaboration in every treatment, ensuring timeless results and meaningful impact.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-4">
                        <div className="space-y-12">
                            <p className="text-charcoal/70 leading-relaxed italic">
                                At AVM Smiles, we believe dental care is more than just treating teeth—it's about crafting experiences, fostering connections, and leaving a lasting impact.
                            </p>
                            <div className="aspect-[3/4] overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1000&auto=format&fit=crop"
                                    alt="Dental Interior"
                                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                                    referrerPolicy="no-referrer"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="lg:col-span-4">
                        <div className="aspect-square overflow-hidden mb-12">
                            <img
                                src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=1000&auto=format&fit=crop"
                                alt="Modern Equipment"
                                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                                referrerPolicy="no-referrer"
                            />
                        </div>
                        <p className="text-sm text-charcoal/60 leading-relaxed">
                            With a deep commitment to creativity, sustainability, and functionality, our expert team transforms ideas into extraordinary dental environments.
                        </p>
                    </div>
                    <div className="lg:col-span-4">
                        <div className="space-y-12">
                            <div className="aspect-[4/3] overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1000&auto=format&fit=crop"
                                    alt="Patient Care"
                                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                                    referrerPolicy="no-referrer"
                                />
                            </div>
                            <p className="text-sm text-charcoal/60 leading-relaxed">
                                From visionary clinic designs to groundbreaking dental technologies, we seamlessly blend artistry with practicality. Every treatment we undertake is a testament to our passion for excellence.
                            </p>
                            <div className="flex gap-4">
                                <Button variant="primary" showArrow={false} onClick={() => { navigate('/about'); window.scrollTo(0, 0); }}>More About Us</Button>
                                <Button variant="outline" showArrow={false} onClick={() => { navigate('/services'); window.scrollTo(0, 0); }}>Our Services</Button>
                            </div>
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
        { name: "Invisible Aligners", desc: "Straighten your teeth discreetly with clear, removable aligners.", icon: Zap, image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?q=80&w=1000&auto=format&fit=crop" },
        { name: "Dental Implants", desc: "Permanent, natural-looking solutions for missing teeth.", icon: ShieldCheck, image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=1000&auto=format&fit=crop" },
        { name: "Smile Design", desc: "Comprehensive cosmetic treatments for your perfect smile.", icon: Heart, image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=1000&auto=format&fit=crop" },
        { name: "Root Canal", desc: "Painless, high-precision treatments to save your natural teeth.", icon: Zap, image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1000&auto=format&fit=crop" },
        { name: "Orthodontics", desc: "Expert corrective treatments for misaligned teeth and jaws.", icon: Users, image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1000&auto=format&fit=crop" },
        { name: "Pediatric Care", desc: "Gentle, friendly dental care specifically for children.", icon: Award, image: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=1000&auto=format&fit=crop" },
    ];

    const displayServices = limit ? services.slice(0, limit) : services;

    return (
        <section className="section-padding bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <SectionHeading
                        subtitle="Our Services"
                        title="Bringing Dental Visions to Life with Precision & Creativity"
                    />
                    <Button variant="outline" onClick={() => { navigate('/services'); window.scrollTo(0, 0); }}>All Services</Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {displayServices.map((service, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="group cursor-pointer"
                            onClick={() => { navigate('/services'); window.scrollTo(0, 0); }}
                        >
                            <div className="aspect-[4/3] overflow-hidden mb-8 relative">
                                <img
                                    src={service.image}
                                    alt={service.name}
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                                    referrerPolicy="no-referrer"
                                />
                                <div className="absolute top-6 left-6 bg-white p-3">
                                    <service.icon className="w-5 h-5 text-primary" />
                                </div>
                            </div>
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-2xl font-medium uppercase tracking-tight">{service.name}</h3>
                            </div>
                            <p className="text-charcoal/60 text-sm leading-relaxed mb-6">
                                {service.desc}
                            </p>
                            <div className="w-full h-[1px] bg-charcoal/10 group-hover:bg-primary transition-colors" />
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

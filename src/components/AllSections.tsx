import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    Plus, Minus, Check, Star, ShieldCheck, Zap,
    Users, Briefcase, Search, Globe, Phone
} from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { Button, SectionHeading } from './ui';
import { cn } from '../lib/utils';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export const Testimonials = () => {
    const reviews = [
        { name: "Janhvi Kansera", text: "My experience was excellent. They were very swift and professional with my treatment. I was treated by Dr Riddhi Rathi; her and the entire team was very attentive.", role: "Patient" },
        { name: "Ravaji Tandel", text: "I had come for full mouth bridge and implant treatment. I am extremely satisfied with the whole treatment. I will highly recommend this particular clinic to one and all.", role: "Patient" },
        { name: "Swarnika Sinha", text: "Absolutely top-notch dental clinic. The doctors are kind, clear and skilled. They made my dental visit stress free. I done my cap treatment here, experience was very good.", role: "Patient" },
        { name: "Seema Turakhia", text: "Thank you Dr Kunal for a painless dental experience. I came for extraction of teeth. The staff and other co doctors were also very helpful and helped calm my nerves.", role: "Patient" },
    ];

    return (
        <section className="section-padding bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <SectionHeading title="What Our Patients Say" subtitle="Real stories from real smiles" />

                <Swiper
                    modules={[Navigation, Autoplay, Pagination]}
                    spaceBetween={30}
                    slidesPerView={1}
                    autoplay={{ delay: 5000 }}
                    pagination={{ clickable: true }}
                    breakpoints={{
                        768: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    className="pb-20"
                >
                    {reviews.map((rev, idx) => (
                        <SwiperSlide key={idx}>
                            <div className="bg-off-white p-12 rounded-[50px] h-full flex flex-col justify-between">
                                <div>
                                    <div className="flex gap-1 mb-8">
                                        {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-4 h-4 fill-primary text-primary" />)}
                                    </div>
                                    <p className="text-charcoal/70 italic leading-relaxed text-lg mb-12">"{rev.text}"</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                                        {rev.name[0]}
                                    </div>
                                    <div>
                                        <h4 className="font-display font-bold text-charcoal">{rev.name}</h4>
                                        <span className="text-[10px] uppercase font-bold text-charcoal/30">{rev.role}</span>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export const FranchiseSection = () => {
    return (
        <section className="section-padding bg-charcoal text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/10 -skew-x-12 translate-x-1/2" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                    <div>
                        <span className="text-xs uppercase tracking-widest font-bold text-primary mb-4 block">Become A Franchise</span>
                        <h2 className="display-text text-5xl md:text-7xl mb-8">JOIN THE AVMSMILES NETWORK</h2>
                        <div className="space-y-6 mb-12">
                            <div className="flex gap-4">
                                <div className="w-6 h-6 rounded-full bg-primary flex-shrink-0 flex items-center justify-center">
                                    <Check className="w-4 h-4 text-white" />
                                </div>
                                <p className="text-white/60 text-sm">Operated using Cloud and AI to bring prosperity to all stakeholders.</p>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-6 h-6 rounded-full bg-primary flex-shrink-0 flex items-center justify-center">
                                    <Check className="w-4 h-4 text-white" />
                                </div>
                                <p className="text-white/60 text-sm">Mentored by Dr. A. Velumani (Thyrocare) and promoted by top dental experts.</p>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-6 h-6 rounded-full bg-primary flex-shrink-0 flex items-center justify-center">
                                    <Check className="w-4 h-4 text-white" />
                                </div>
                                <p className="text-white/60 text-sm">Zero operational loss risk for entrepreneurs and dental professionals.</p>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-6 h-6 rounded-full bg-primary flex-shrink-0 flex items-center justify-center">
                                    <Check className="w-4 h-4 text-white" />
                                </div>
                                <p className="text-white/60 text-sm">Honest brand bringing quality care at affordable costs.</p>
                            </div>
                        </div>
                        <Button variant="primary">Apply For Franchise</Button>
                    </div>

                    <div className="bg-white/5 glass p-12 rounded-[60px] border border-white/10">
                        <h3 className="display-text text-3xl mb-8">Franchise Inquiry</h3>
                        <form className="space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <input type="text" placeholder="Name" className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 outline-none focus:border-primary transition-colors" />
                                <input type="tel" placeholder="Contact Number" className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 outline-none focus:border-primary transition-colors" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <select title="Are You A Dentist?" className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 outline-none focus:border-primary transition-colors appearance-none">
                                    <option className="bg-charcoal">Are You A Dentist?</option>
                                    <option className="bg-charcoal">Yes</option>
                                    <option className="bg-charcoal">No</option>
                                </select>
                                <input type="text" placeholder="PIN Code" className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 outline-none focus:border-primary transition-colors" />
                            </div>
                            <input type="email" placeholder="Email" className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 outline-none focus:border-primary transition-colors" />
                            <Button variant="primary" className="w-full justify-center py-5">Submit Application</Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export const CareerSection = () => {
    const benefits = [
        { title: "Standards that remove guesswork", desc: "We use documented clinical SOPs, sterilisation logs, and written treatment plans. You’ll know exactly how to examine, plan, consent, and review.", icon: ShieldCheck },
        { title: "Expert Guidance at every step", desc: "Regular case discussions with experienced seniors (incl. Dr. Riddhi & Dr. Kunal), imaging reviews, and constructive audits.", icon: Users },
        { title: "Tools that respect your time", desc: "With digital records, indicated RVG/OPG/CBCT, calibrated materials, and skilled assistants, friction drops to near zero.", icon: Zap },
    ];

    return (
        <section className="section-padding bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-24">
                    <span className="text-xs uppercase tracking-widest font-bold text-primary mb-4 block">Join Our Team</span>
                    <h2 className="display-text text-5xl md:text-7xl mb-8">WHY WORK WITH US?</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
                    {benefits.map((benefit, idx) => (
                        <div key={idx} className="text-center">
                            <div className="w-16 h-16 bg-off-white rounded-3xl flex items-center justify-center mx-auto mb-8">
                                <benefit.icon className="w-8 h-8 text-primary" />
                            </div>
                            <h3 className="display-text text-2xl mb-4">{benefit.title}</h3>
                            <p className="text-charcoal/60 text-sm leading-relaxed">{benefit.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="bg-off-white p-12 md:p-24 rounded-[80px] flex flex-col lg:flex-row gap-16 items-center">
                    <div className="lg:w-1/2">
                        <h3 className="display-text text-4xl mb-6">Upload Your Resume</h3>
                        <p className="text-charcoal/60 mb-8">We are always looking for talented dental professionals to join our growing network.</p>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white">
                                <Briefcase className="w-6 h-6" />
                            </div>
                            <span className="text-sm font-bold uppercase tracking-widest">Current Openings: 15+</span>
                        </div>
                    </div>
                    <div className="lg:w-1/2 w-full">
                        <form className="space-y-4">
                            <input type="text" placeholder="Name" className="w-full bg-white rounded-full px-8 py-4 outline-none border border-charcoal/5 focus:border-primary transition-colors" />
                            <input type="tel" placeholder="Phone" className="w-full bg-white rounded-full px-8 py-4 outline-none border border-charcoal/5 focus:border-primary transition-colors" />
                            <div className="grid grid-cols-2 gap-4">
                                <input type="text" placeholder="Age" className="w-full bg-white rounded-full px-8 py-4 outline-none border border-charcoal/5 focus:border-primary transition-colors" />
                                <input type="text" placeholder="PIN Code" className="w-full bg-white rounded-full px-8 py-4 outline-none border border-charcoal/5 focus:border-primary transition-colors" />
                            </div>
                            <div className="relative border-2 border-dashed border-charcoal/10 rounded-[30px] p-8 text-center hover:border-primary transition-colors cursor-pointer overflow-hidden group">
                                <input type="file" title="Upload Resume" accept=".pdf,.doc,.docx" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10 block" />
                                <p className="text-xs uppercase font-bold text-charcoal/40 group-hover:text-primary transition-colors">Upload PDF or DOC/DOCX, max 10MB</p>
                            </div>
                            <Button variant="primary" className="w-full justify-center py-5">Submit Application</Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

// Merged Sections3
const deg2rad = (deg: number) => deg * (Math.PI / 180);

const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Radius of the earth in km
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in km
};

const getClinicStatus = () => {
    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours();

    if (day === 0) return { isOpen: false, message: "Closed (Sunday)" };

    if (day >= 1 && day <= 5) {
        if (hour >= 8 && hour < 18) return { isOpen: true, message: "Open Now" };
        return { isOpen: false, message: hour < 8 ? "Opens at 8 AM" : "Closed for today" };
    }

    if (day === 6) {
        if (hour >= 8 && hour < 14) return { isOpen: true, message: "Open Now" };
        return { isOpen: false, message: hour < 8 ? "Opens at 8 AM" : "Closed for today" };
    }

    return { isOpen: false, message: "Closed" };
};

import clinicData from '../data/clinics.json';

export const ClinicsSection = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCountry, setSelectedCountry] = useState('All');
    const [selectedState, setSelectedState] = useState('All');
    const [selectedTaluk, setSelectedTaluk] = useState('All');
    const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setUserLocation({
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                    });
                },
                (error) => {
                    console.error("Error getting location:", error);
                }
            );
        }
    }, []);

    const clinics = clinicData.map((c: any, index: number) => ({
        country: "India",
        state: c.state || "Unknown",
        city: c.city || "Unknown",
        taluk: c.city || "Unknown",
        name: `${c.city} Clinic ${index + 1}`,
        address: c.address,
        phone: c.phone,
        lat: 20.5937 + (Math.random() - 0.5),
        lng: 78.9629 + (Math.random() - 0.5),
    }));

    const countries = ['All', ...new Set(clinics.map(c => c.country))];
    const states = ['All', ...new Set(clinics.filter(c => selectedCountry === 'All' || c.country === selectedCountry).map(c => c.state))];
    const taluks = ['All', ...new Set(clinics.filter(c => (selectedCountry === 'All' || c.country === selectedCountry) && (selectedState === 'All' || c.state === selectedState)).map(c => c.taluk))];

    const filteredClinics = clinics.map(c => {
        let distance = null;
        if (userLocation) {
            distance = calculateDistance(userLocation.lat, userLocation.lng, c.lat, c.lng);
        }
        return { ...c, distance };
    }).filter(c => {
        const matchesSearch = c.city.toLowerCase().includes(searchQuery.toLowerCase()) || c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.address.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCountry = selectedCountry === 'All' || c.country === selectedCountry;
        const matchesState = selectedState === 'All' || c.state === selectedState;
        const matchesTaluk = selectedTaluk === 'All' || c.taluk === selectedTaluk;
        return matchesSearch && matchesCountry && matchesState && matchesTaluk;
    }).sort((a, b) => {
        if (a.distance !== null && b.distance !== null) {
            return a.distance - b.distance;
        }
        return 0;
    });

    const getDirectionsUrl = (clinic: any) => {
        const query = `avm smiles in ${clinic.taluk}, ${clinic.city}`;
        return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
    };

    return (
        <section className="section-padding bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-16 gap-8">
                    <SectionHeading title="Our Clinics" subtitle="Find an AVMSmiles clinic near you" />

                    <div className="flex flex-col md:flex-row gap-4 w-full lg:w-auto">
                        <div className="relative flex-1 md:w-64">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/30 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="Search area..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-off-white rounded-none pl-12 pr-6 py-4 text-sm outline-none border-b border-charcoal/10 focus:border-primary transition-colors"
                            />
                        </div>

                        <div className="grid grid-cols-3 gap-0 w-full md:w-auto border border-charcoal/10">
                            <select
                                title="Select Country"
                                value={selectedCountry}
                                onChange={(e) => { setSelectedCountry(e.target.value); setSelectedState('All'); setSelectedTaluk('All'); }}
                                className="bg-white px-6 py-4 text-[10px] font-bold uppercase tracking-widest outline-none border-r border-charcoal/10 focus:bg-off-white cursor-pointer appearance-none"
                            >
                                {countries.map(c => <option key={c} value={c}>{c === 'All' ? 'Country' : c}</option>)}
                            </select>
                            <select
                                title="Select State"
                                value={selectedState}
                                onChange={(e) => { setSelectedState(e.target.value); setSelectedTaluk('All'); }}
                                className="bg-white px-6 py-4 text-[10px] font-bold uppercase tracking-widest outline-none border-r border-charcoal/10 focus:bg-off-white cursor-pointer appearance-none"
                            >
                                {states.map(s => <option key={s} value={s}>{s === 'All' ? 'State' : s}</option>)}
                            </select>
                            <select
                                title="Select Taluk"
                                value={selectedTaluk}
                                onChange={(e) => setSelectedTaluk(e.target.value)}
                                className="bg-white px-6 py-4 text-[10px] font-bold uppercase tracking-widest outline-none focus:bg-off-white cursor-pointer appearance-none"
                            >
                                {taluks.map(t => <option key={t} value={t}>{t === 'All' ? 'Taluk' : t}</option>)}
                            </select>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {filteredClinics.length > 0 ? (
                        filteredClinics.map((clinic, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: (idx % 6) * 0.1 }}
                                className="group border-b border-charcoal/10 pb-12"
                            >
                                <div className="flex justify-between items-start mb-8">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] uppercase font-bold tracking-widest text-primary mb-1">{clinic.state}</span>
                                        <span className="text-[8px] uppercase font-bold tracking-widest text-charcoal/30">{clinic.city}</span>
                                    </div>
                                    <div className="flex flex-col items-end gap-2">
                                        {clinic.distance !== null && (
                                            <div className="flex items-center gap-2">
                                                {idx === 0 && searchQuery === '' && (
                                                    <span className="text-[8px] bg-primary text-white px-2 py-0.5 font-bold uppercase tracking-widest">Closest</span>
                                                )}
                                                <div className="text-[10px] font-mono text-charcoal/40 bg-off-white px-3 py-1">
                                                    {clinic.distance.toFixed(1)} KM AWAY
                                                </div>
                                            </div>
                                        )}
                                        <div className={cn(
                                            "text-[8px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full",
                                            getClinicStatus().isOpen ? "bg-emerald-500/10 text-emerald-600" : "bg-red-500/10 text-red-600"
                                        )}>
                                            {getClinicStatus().message}
                                        </div>
                                    </div>
                                </div>
                                <h3 className="text-3xl font-medium uppercase tracking-tight mb-6 group-hover:text-primary transition-colors">{clinic.name}</h3>
                                <p className="text-sm text-charcoal/60 leading-relaxed mb-10 min-h-[3rem]">{clinic.address}</p>
                                <div className="flex flex-wrap gap-6">
                                    <a
                                        href="tel:+917892930467"
                                        className="text-[10px] uppercase font-bold tracking-widest text-charcoal hover:text-primary flex items-center gap-2 transition-colors"
                                    >
                                        Call Now <Phone className="w-3 h-3" />
                                    </a>
                                    <a
                                        href={getDirectionsUrl(clinic)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-[10px] uppercase font-bold tracking-widest text-charcoal hover:text-primary flex items-center gap-2 transition-colors"
                                    >
                                        Directions <Globe className="w-3 h-3" />
                                    </a>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <div className="col-span-full py-20 text-center">
                            <p className="text-charcoal/40 uppercase tracking-widest font-bold">No clinics found matching your filters.</p>
                            <button
                                onClick={() => { setSelectedCountry('All'); setSelectedState('All'); setSelectedTaluk('All'); setSearchQuery(''); }}
                                className="mt-4 text-primary font-bold uppercase tracking-widest text-xs underline underline-offset-4"
                            >
                                Reset All Filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export const DetailedServices = () => {
    const [active, setActive] = useState(0);

    const services = [
        {
            title: "Architectural Smile Design",
            desc: "We develop innovative dental concepts, ensuring each smile is practical, aesthetically appealing, and built for longevity. From initial scans to technical documentation, we create custom solutions tailored to your facial structure.",
            image: "https://images.unsplash.com/photo-1588776814546-1ffce47267a5?q=80&w=1000&auto=format&fit=crop",
            points: [
                "Concept development & feasibility studies",
                "Schematic design & 3D visualization",
                "Detailed clinical planning & documentation",
                "Compliance with local health regulations",
                "Coordination with specialist surgeons"
            ]
        },
        {
            title: "Advanced Implantology",
            desc: "Our implant procedures are meticulously planned using guided surgery techniques to ensure optimal placement and long-term success.",
            image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=1000&auto=format&fit=crop",
            points: [
                "Digital surgical guides",
                "Bone grafting & sinus lifts",
                "Immediate load implants",
                "Full arch restoration"
            ]
        },
        {
            title: "Invisible Orthodontics",
            desc: "Straighten your teeth without the look of traditional braces using our proprietary clear aligner systems.",
            image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=1000&auto=format&fit=crop",
            points: [
                "AI-driven tooth movement simulation",
                "Custom-fit transparent aligners",
                "Accelerated treatment options",
                "Remote monitoring capabilities"
            ]
        }
    ];

    return (
        <section className="section-padding bg-off-white">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
                    <div className="lg:col-span-6">
                        <SectionHeading
                            subtitle="Our Service"
                            title="Comprehensive Dental Solutions from Concept to Completion"
                        />
                        <p className="text-charcoal/60 mb-12 leading-relaxed">
                            At AVM Smiles, we provide end-to-end dental services that blend creativity, functionality, and sustainability. Whether you're envisioning a modern smile, a functional restoration, or an innovative dental space, we bring expertise and precision to every project.
                        </p>
                        <div className="aspect-square overflow-hidden mb-12">
                            <img
                                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1000&auto=format&fit=crop"
                                alt="Clinic Interior"
                                className="w-full h-full object-cover grayscale"
                                referrerPolicy="no-referrer"
                            />
                        </div>
                    </div>

                    <div className="lg:col-span-6 space-y-12">
                        {services.map((s, i) => (
                            <div key={i} className="border-b border-charcoal/10 pb-12">
                                <button
                                    onClick={() => setActive(i)}
                                    className="flex items-center justify-between w-full text-left mb-8 group"
                                >
                                    <h3 className="text-3xl font-medium uppercase tracking-tight group-hover:text-primary transition-colors">{s.title}</h3>
                                    <div className={cn("transition-transform duration-500", active === i ? "rotate-45" : "")}>
                                        <Plus className="w-6 h-6" />
                                    </div>
                                </button>

                                <AnimatePresence>
                                    {active === i && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                                <div>
                                                    <p className="text-sm text-charcoal/60 leading-relaxed mb-8">{s.desc}</p>
                                                    <Button variant="primary" showArrow={false} className="px-8 py-3">Learn More</Button>
                                                </div>
                                                <div>
                                                    <div className="aspect-square overflow-hidden mb-8">
                                                        <img src={s.image} alt={s.title} className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                                                    </div>
                                                    <div className="space-y-4">
                                                        <p className="text-[10px] font-bold uppercase tracking-widest text-charcoal/40">Key Points</p>
                                                        <ul className="space-y-3">
                                                            {s.points.map((p, pi) => (
                                                                <li key={pi} className="flex items-start gap-3 text-xs text-charcoal/70">
                                                                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1" />
                                                                    {p}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export const MentorsSection = () => {
    const mentors = [
        { name: "Dr. A Velumani", title: "PhD", role: "Owner, Thyrocare · Director, AVMSmiles", img: "https://t3.ftcdn.net/jpg/02/00/90/24/360_F_200902415_G4eZ9bF01mPciktwDya2y8XCMjR4dbFO.jpg" },
        { name: "Dr. Kunal Shet", title: "MDS, MBA", role: "Promoted By Founder, Orthosquare · Director, AVMSmiles", img: "/dr-kunal-shet.png" },
        { name: "Dr. Riddhi Rathi Shet", title: "MDS", role: "Promoted By Founder, Orthosquare · Director, AVMSmiles", img: "/dr-riddhi-rathi-shet.png" },
    ];

    return (
        <section className="section-padding bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-12">
                    {mentors.map((mentor, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="group"
                        >
                            <div className="aspect-[3/4] rounded-[50px] overflow-hidden mb-8 bg-off-white">
                                <img
                                    src={mentor.img}
                                    alt={mentor.name}
                                    className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-700"
                                    referrerPolicy="no-referrer"
                                />
                            </div>
                            <h3 className="display-text text-2xl mb-2">{mentor.name}</h3>
                            <p className="text-primary text-xs font-bold uppercase tracking-widest mb-4">{mentor.title}</p>
                            <p className="text-charcoal/40 text-sm">{mentor.role}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export * from './Sections';

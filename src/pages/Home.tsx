import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Button } from '../components/ui';
import { AboutSection, ServicesGrid, Testimonials, FranchiseSection, CareerSection, FAQSection, ContactSection } from '../components/AllSections';
import { useNavigate } from 'react-router-dom';
import { SEO } from '../components/SEO';

/* ── Animated counter hook ── */
function useCounter(target: number, duration = 2000, start = false) {
    const [count, setCount] = useState(0);
    useEffect(() => {
        if (!start) return;
        let startTime: number | null = null;
        const step = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            setCount(Math.floor(progress * target));
            if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }, [target, duration, start]);
    return count;
}

/* ── Particle dot background ── */
const ParticleDots = () => {
    const dots = Array.from({ length: 60 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2 + 1,
        delay: Math.random() * 5,
        duration: Math.random() * 4 + 3,
    }));
    return (
        <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
            {dots.map(d => (
                <motion.div
                    key={d.id}
                    className="absolute rounded-full bg-white"
                    style={{ left: `${d.x}%`, top: `${d.y}%`, width: d.size, height: d.size, opacity: 0.15 }}
                    animate={{ opacity: [0.05, 0.3, 0.05], y: [0, -20, 0] }}
                    transition={{ duration: d.duration, delay: d.delay, repeat: Infinity, ease: 'easeInOut' }}
                />
            ))}
        </div>
    );
};

/* ── Animated Stat Card ── */
const StatCard = ({ value, suffix = '', label, delay = 0, started }: { value: number; suffix?: string; label: string; delay?: number; started: boolean }) => {
    const count = useCounter(value, 2000, started);
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay }}
            className="relative group"
        >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-sm" />
            <div className="relative p-4 border-l border-white/10 hover:border-primary/50 transition-colors duration-500 min-w-0 overflow-hidden">
                <div className="text-4xl font-display font-medium text-white mb-1 tabular-nums truncate">
                    {count}{suffix}
                </div>
                <div className="text-[9px] uppercase tracking-[0.2em] text-white/30 font-bold">{label}</div>
            </div>
        </motion.div>
    );
};

/* ── Live Pulsing Indicator ── */
const LiveIndicator = () => (
    <div className="flex items-center gap-2">
        <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
        </span>
        <span className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-bold">Live Network</span>
    </div>
);

/* ── Floating Orb ── */
const FloatingOrb = ({ x, y, size, color, delay }: { x: string; y: string; size: number; color: string; delay: number }) => (
    <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{ left: x, top: y, width: size, height: size, background: color, filter: 'blur(60px)', opacity: 0.15 }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 8, delay, repeat: Infinity, ease: 'easeInOut' }}
    />
);

const HomeHero = () => {
    const navigate = useNavigate();
    const ref = useRef<HTMLDivElement>(null);
    const [statsStarted, setStatsStarted] = useState(false);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    useEffect(() => {
        const timer = setTimeout(() => setStatsStarted(true), 600);
        return () => clearTimeout(timer);
    }, []);

    return (
        <section ref={ref} className="relative min-h-screen flex items-start md:items-center overflow-x-hidden bg-charcoal pt-24 md:pt-0">
            {/* Parallax background */}
            <motion.div className="absolute inset-0 z-0" style={{ y }}>
                <img
                    src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2000&auto=format&fit=crop"
                    alt="Modern Dental Clinic"
                    className="w-full h-full object-cover brightness-[0.25]"
                    referrerPolicy="no-referrer"
                />
            </motion.div>

            {/* Layered overlays */}
            <div className="absolute inset-0 z-[1] bg-gradient-to-br from-charcoal/80 via-charcoal/40 to-transparent" />
            <div className="absolute inset-0 z-[1] bg-gradient-to-t from-charcoal via-transparent to-transparent" />

            {/* Floating orbs */}
            <FloatingOrb x="10%" y="20%" size={400} color="radial-gradient(circle, rgba(227,30,36,0.8), transparent)" delay={0} />
            <FloatingOrb x="70%" y="60%" size={300} color="radial-gradient(circle, rgba(59,59,152,0.8), transparent)" delay={2} />
            <FloatingOrb x="50%" y="10%" size={250} color="radial-gradient(circle, rgba(0,240,255,0.5), transparent)" delay={4} />

            {/* Particle dots */}
            <ParticleDots />

            {/* Cyber grid */}
            <div className="absolute inset-0 z-[1] cyber-grid opacity-30" />

            {/* Content */}
            <motion.div className="max-w-7xl mx-auto px-5 md:px-12 lg:px-24 relative z-10 w-full py-10 md:py-0" style={{ opacity }}>
                {/* Top badge */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-6 md:mb-12 flex items-center gap-4 flex-wrap"
                >
                    <LiveIndicator />
                    <div className="h-px flex-1 max-w-xs bg-gradient-to-r from-white/20 to-transparent hidden sm:block" />
                    <span className="cyber-badge hidden sm:inline-block">Est. 2020 · India's Future of Dentistry</span>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-12 items-start lg:items-end">
                    <div className="lg:col-span-8">
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9, delay: 0.1 }}
                        >
                            {/* Main headline with gradient */}
                            <h1 className="display-text text-[2.5rem] sm:text-5xl md:text-[110px] text-white mb-4 md:mb-8 leading-[0.95]">
                                DESIGNING<br />
                                THE FUTURE<br />
                                <span className="relative inline-block">
                                    <span className="text-transparent bg-clip-text hero-headline-gradient">
                                        OF SMILES.
                                    </span>
                                </span>
                            </h1>

                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                                className="text-white/50 text-base md:text-xl max-w-lg mb-6 md:mb-12 leading-relaxed font-light"
                            >
                                Innovators in dentistry and patient care. We craft bold, inspired smiles with precision and creativity. <span className="text-white/80">Build the future with us.</span>
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.6 }}
                                className="flex flex-col sm:flex-row flex-wrap gap-3"
                            >
                                <Button
                                    variant="secondary"
                                    className="w-full sm:w-auto px-8 py-4 neon-glow-red"
                                    onClick={() => { navigate('/contact'); window.scrollTo(0, 0); }}
                                >
                                    Book A Consultation
                                </Button>
                                <Button
                                    variant="outline"
                                    className="w-full sm:w-auto px-8 py-4 border-white/20 text-white hover:bg-white hover:text-charcoal backdrop-blur-sm"
                                    onClick={() => { navigate('/services'); window.scrollTo(0, 0); }}
                                >
                                    Explore Services
                                </Button>
                            </motion.div>
                        </motion.div>
                    </div>

                    {/* Stats panel */}
                    <div className="lg:col-span-4 w-full">
                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="relative"
                        >
                            {/* Glow border effect */}
                            <div className="absolute inset-0 hero-stats-border">
                                <div className="w-full h-full bg-charcoal/60 rounded-sm" />
                            </div>

                            <div className="relative glass-neon p-8 rounded-sm">
                                {/* Header */}
                                <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/5">
                                    <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-white/30">Network Status</span>
                                    <div className="flex items-center gap-2">
                                        <span className="relative flex h-1.5 w-1.5">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                                            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                                        </span>
                                        <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-widest">Active</span>
                                    </div>
                                </div>

                                {/* Stats */}
                                <div className="grid grid-cols-2 gap-0">
                                    <StatCard value={200} suffix="+" label="Clinics Opened" delay={0.5} started={statsStarted} />
                                    <StatCard value={15} suffix="+" label="Cities" delay={0.7} started={statsStarted} />
                                    <StatCard value={50} suffix="K+" label="Patients Served" delay={0.9} started={statsStarted} />
                                    <StatCard value={20} suffix="+" label="Years Exp." delay={1.1} started={statsStarted} />
                                </div>

                                {/* Footer */}
                                <div className="mt-8 pt-6 border-t border-white/5">
                                    <div className="text-[8px] font-mono text-white/20 uppercase tracking-widest leading-relaxed">
                                        Owned by Dr. A. Velumani · Thyrocare Founder<br />
                                        Cloud &amp; AI Powered DSO Network
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.div>

            {/* Scroll indicator — desktop only */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-3 hidden md:flex"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
            >
                <span className="text-[8px] uppercase tracking-[0.3em] text-white/30 font-bold">Scroll</span>
                <motion.div
                    className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent"
                    animate={{ scaleY: [0, 1, 0], opacity: [0, 1, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ transformOrigin: 'top' }}
                />
            </motion.div>
        </section>
    );
};

/* ── Web3 Metrics Bar ── */
const MetricsBar = () => {
    const metrics = [
        { label: 'Pain-Free Treatments', value: '99.2%' },
        { label: 'Patient Satisfaction', value: '4.9 / 5' },
        { label: 'Same-Day Diagnosis', value: '< 2 hrs' },
        { label: 'AI-Assisted Planning', value: '100%' },
        { label: 'Sterilisation Standard', value: 'ISO 9001' },
    ];
    return (
        <div className="bg-deep border-y border-white/5 overflow-hidden">
            <div className="flex animate-marquee w-max">
                {[...metrics, ...metrics].map((m, i) => (
                    <div key={i} className="flex items-center gap-6 px-12 py-5 border-r border-white/5 flex-shrink-0">
                        <span className="text-white/20 text-[9px] uppercase tracking-[0.2em] font-bold">{m.label}</span>
                        <span className="text-primary font-mono font-bold text-sm">{m.value}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default function Home() {
    return (
        <>
            <SEO
                title="Home"
                description="Welcome to AVMSmiles. We craft bold, inspired smiles with precision and creativity. Build the future with us."
            />
            <HomeHero />
            <MetricsBar />
            <AboutSection />
            <ServicesGrid limit={6} />
            <Testimonials />
            <FranchiseSection />
            <CareerSection />
            <FAQSection />
            <ContactSection />
        </>
    );
}

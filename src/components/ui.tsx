import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, X, Zap, ShieldCheck } from 'lucide-react';
import { cn } from '../lib/utils';
import { Link, useNavigate } from 'react-router-dom';

export const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('button') ||
        target.closest('a') ||
        target.tagName === 'SELECT' ||
        target.tagName === 'INPUT'
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] hidden lg:block">
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-primary rounded-full"
        animate={{
          x: mousePos.x - 4,
          y: mousePos.y - 4,
          scale: isHovering ? 0 : 1
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 400, mass: 0.5 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 border border-secondary/30 rounded-full flex items-center justify-center"
        animate={{
          x: mousePos.x - 16,
          y: mousePos.y - 16,
          scale: isHovering ? 1.5 : 1,
          borderColor: isHovering ? 'rgba(227, 30, 36, 0.5)' : 'rgba(59, 59, 152, 0.3)'
        }}
        transition={{ type: 'spring', damping: 20, stiffness: 200, mass: 0.8 }}
      >
        {isHovering && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-primary"
          >
            <Sparkles className="w-4 h-4" />
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export const Logo = ({ className, onClick, light = false }: { className?: string; onClick?: () => void; light?: boolean }) => {
  const navigate = useNavigate();
  return (
    <div
      className={cn("cursor-pointer flex flex-col items-center scale-75 origin-left", className)}
      onClick={onClick || (() => navigate('/'))}
    >
      <div className="flex border-2 border-primary overflow-hidden rounded-sm bg-white">
        <div className="bg-primary p-2 flex items-center justify-center">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
            <span className="text-secondary font-black text-sm italic">AVM</span>
          </div>
        </div>
        <div className="bg-white p-2 flex flex-col items-center justify-center min-w-[80px] relative">
          <span className="text-secondary font-bold text-xl leading-none">Smiles</span>
          <div className="w-8 h-2 border-b-2 border-primary rounded-[100%] mt-1" />
        </div>
      </div>
      <div className={cn(
        "font-bold text-[10px] uppercase tracking-[0.2em] mt-1 transition-colors",
        light ? "text-white drop-shadow-sm" : "text-secondary"
      )}>
        Dental Wellness
      </div>
    </div>
  )
};

export const Button = ({
  children,
  variant = 'primary',
  className,
  showArrow = true,
  ...props
}: {
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'ghost' | 'secondary';
  className?: string;
  showArrow?: boolean;
  [key: string]: any;
}) => {
  const variants = {
    primary: 'bg-charcoal text-white hover:bg-primary',
    secondary: 'bg-primary text-white hover:bg-charcoal',
    outline: 'border border-charcoal text-charcoal hover:bg-charcoal hover:text-white',
    ghost: 'text-charcoal hover:opacity-60',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn('pill-button', variants[variant], className)}
      {...props}
    >
      <span className="flex items-center gap-3">
        {children}
        {showArrow && <ArrowRight className="w-4 h-4" />}
      </span>
    </motion.button>
  );
};

export const SectionHeading = ({ title, subtitle, centered = false }: { title: string; subtitle?: string; centered?: boolean }) => (
  <div className={cn("mb-20", centered ? "text-center" : "text-left")}>
    {subtitle && (
      <p className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-40 text-charcoal mb-6">
        {subtitle}
      </p>
    )}
    <h2 className="display-text text-5xl md:text-7xl uppercase text-charcoal max-w-4xl">
      {title}
    </h2>
  </div>
);

export const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
      className="fixed inset-0 z-[100] bg-charcoal flex flex-col items-center justify-center"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <Logo className="scale-150 origin-center" />
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="mt-12 text-white/40 text-xs uppercase tracking-[0.3em]"
      >
        Trusted Care. Affordable Prices.
      </motion.p>
    </motion.div>
  );
};

export const ConsultationModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-charcoal/80 backdrop-blur-xl"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl bg-white rounded-[60px] overflow-hidden shadow-2xl border border-white/20"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-secondary to-primary animate-gradient-x" />
            <button
              title="Close Consultation Modal"
              onClick={onClose}
              className="absolute top-8 right-8 w-10 h-10 bg-charcoal/5 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-12 bg-charcoal text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]" />
                </div>
                <div className="relative z-10">
                  <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-primary mb-4 block">AI Consultation</span>
                  <h3 className="display-text text-4xl mb-6">SECURE YOUR FUTURE SMILE</h3>
                  <p className="text-white/60 text-sm leading-relaxed mb-8">
                    Our AI-guided consultation process ensures you get the most accurate diagnostic overview before you even step into our clinic.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center">
                        <Zap className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-widest">Instant Analysis</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center">
                        <ShieldCheck className="w-4 h-4 text-secondary" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-widest">Secure Data</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-12">
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-charcoal/40 ml-4">Full Name</label>
                    <input type="text" placeholder="John Doe" className="w-full bg-off-white rounded-full px-6 py-3 outline-none border border-transparent focus:border-primary transition-all text-sm" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-charcoal/40 ml-4">Phone Number</label>
                    <input type="tel" placeholder="+91 00000 00000" className="w-full bg-off-white rounded-full px-6 py-3 outline-none border border-transparent focus:border-primary transition-all text-sm" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-charcoal/40 ml-4">Preferred Service</label>
                    <select title="Preferred Service" className="w-full bg-off-white rounded-full px-6 py-3 outline-none border border-transparent focus:border-primary transition-all text-sm appearance-none">
                      <option>Invisible Aligners</option>
                      <option>Dental Implants</option>
                      <option>Smile Design</option>
                      <option>General Checkup</option>
                    </select>
                  </div>
                  <Button variant="primary" className="w-full justify-center py-4 mt-4" type="submit">Book Free Consultation</Button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

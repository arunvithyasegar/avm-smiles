import React from 'react';
import { motion } from 'motion/react';
import { Button } from '../components/ui';
import { useNavigate } from 'react-router-dom';
import { SEO } from '../components/SEO';

export default function NotFound() {
    const navigate = useNavigate();

    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-off-white">
            <SEO title="404 Not Found" description="The page you are looking for does not exist." />

            <div className="absolute inset-0 z-0 opacity-10 pointer-events-none flex items-center justify-center">
                <span className="font-display text-[300px] md:text-[500px] text-charcoal/5 font-bold translate-y-20">404</span>
            </div>

            <div className="relative z-10 text-center px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, type: "spring" }}
                >
                    <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
                        <span className="text-primary text-4xl font-display font-medium">?</span>
                    </div>
                    <h1 className="display-text text-5xl md:text-7xl mb-6">Page Not Found</h1>
                    <p className="text-charcoal/60 text-lg max-w-md mx-auto mb-10">
                        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                    </p>
                    <Button variant="primary" onClick={() => navigate('/')} className="mx-auto px-8 py-4">
                        Return to Home
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}

import React from 'react';
import { AboutSection, MentorsSection, FAQSection } from '../components/AllSections';
import { SEO } from '../components/SEO';

export default function About() {
    return (
        <>
            <SEO
                title="About Us"
                description="Learn more about AVMSmiles, our philosophy, and our goal of reshaping the future of dentistry."
            />
            <div className="pt-32 bg-off-white">
                <div className="max-w-7xl mx-auto px-6 py-24">
                    <h1 className="display-text text-6xl md:text-8xl mb-12">COMPREHENSIVE DENTAL CARE FOR LIFELONG SMILES</h1>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                        <div className="space-y-8 text-charcoal/70 leading-relaxed text-lg">
                            <p>AVMSmiles is a DSO operated using Cloud and AI to bring prosperity. Owned by Dr. A Velumani who founded Thyrocare, India's largest preventive care lab and exited in 2021 at USD 1 Billion valuation.</p>
                            <p>He is guiding Dr. Kunal Shet (MDS, MBA) and Dr. Riddhi Rathi Shet (MDS) to bring perfection, improve performance, enhance the profitability and bring out prosperity.</p>
                            <p>The Husband Wife duo are the highest rated Dentist Professionals in India with a rich experience of 20 years in dental practice (~500+ dental clinics across 50+ cities) and distinction of placing highest no of implants in India.</p>
                        </div>
                        <div className="grid grid-cols-1 gap-8">
                            <div className="bg-white p-12 rounded-[50px] shadow-sm">
                                <h3 className="display-text text-2xl mb-6">Our Philosophy</h3>
                                <p className="text-sm text-charcoal/60 leading-relaxed">Our philosophy is simple: well aligned teeth are easy to clean and clean teeth is the only way to ensure that your teeth last your a life time.</p>
                            </div>
                            <div className="bg-primary text-white p-12 rounded-[50px] shadow-sm">
                                <h3 className="display-text text-2xl mb-6">Our Goal</h3>
                                <p className="text-sm text-white/80 leading-relaxed">We are dedicated to providing the highest standard of care to each patient. Our goal is to ensure that every individual receives top-notch dental treatment.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <AboutSection />
            <MentorsSection />
            <FAQSection />
        </>
    );
}

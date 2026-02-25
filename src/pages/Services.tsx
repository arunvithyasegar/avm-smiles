import React from 'react';
import { ContactSection, FAQSection } from '../components/AllSections';
import { TreatmentsSection } from '../components/TreatmentsSection';
import { SEO } from '../components/SEO';

export default function Services() {
    return (
        <div className="pt-32 bg-off-white">
            <SEO
                title="Our Services & Treatments"
                description="Explore our wide range of world-class dental services including Root Canals, Implants, Aligners, and more."
            />
            <TreatmentsSection />
            <FAQSection />
            <ContactSection />
        </div>
    );
}

import React from 'react';
import { ClinicsSection, FAQSection } from '../components/AllSections';
import { SEO } from '../components/SEO';

export default function Clinics() {
    return (
        <div className="pt-32">
            <SEO
                title="Our Clinics"
                description="Find an AVMSmiles clinic near you. We have over 200+ clinics across India offering comprehensive dental care."
            />
            <ClinicsSection />
            <FAQSection />
        </div>
    );
}

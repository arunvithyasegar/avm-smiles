import React from 'react';
import { CareerSection, FAQSection } from '../components/AllSections';
import { SEO } from '../components/SEO';

export default function Career() {
    return (
        <div className="pt-32">
            <SEO
                title="Careers"
                description="Join the AVMSmiles team. We are always looking for talented dental professionals to join our growing network."
            />
            <CareerSection />
            <FAQSection />
        </div>
    );
}

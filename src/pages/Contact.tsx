import React from 'react';
import { ContactSection, FAQSection } from '../components/AllSections';
import { SEO } from '../components/SEO';

export default function Contact() {
    return (
        <div className="pt-32">
            <SEO
                title="Contact Us"
                description="Ready to take the first step toward realizing your dream smile? Contact AVMSmiles today for a consultation."
            />
            <ContactSection />
            <FAQSection />
        </div>
    );
}

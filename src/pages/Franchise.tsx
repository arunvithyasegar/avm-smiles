import React from 'react';
import { Globe, Award, ShieldCheck, Heart } from 'lucide-react';
import { Button } from '../components/ui';
import { AboutSection, FAQSection } from '../components/AllSections';
import { SEO } from '../components/SEO';

export default function Franchise() {
    return (
        <div className="pt-32">
            <SEO
                title="Become A Franchise"
                description="Join the AVMSmiles network and operate a Dental Clinic without the risk of operational losses."
            />
            <div className="max-w-7xl mx-auto px-6 py-24">
                <h1 className="display-text text-6xl md:text-8xl mb-12">BECOME A FRANCHISE</h1>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-24">
                    <div className="space-y-8">
                        <div className="flex gap-6 p-8 bg-off-white rounded-[40px]">
                            <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center flex-shrink-0">
                                <Globe className="text-white w-6 h-6" />
                            </div>
                            <p className="text-charcoal/70 leading-relaxed">AVM Smiles is the Dental platform operated using Cloud and AI to bring prosperity to all the stakeholders.</p>
                        </div>
                        <div className="flex gap-6 p-8 bg-off-white rounded-[40px]">
                            <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center flex-shrink-0">
                                <Award className="text-white w-6 h-6" />
                            </div>
                            <p className="text-charcoal/70 leading-relaxed">This platform is owned by Dr. A. Velumani (creator of "Thyrocare") and promoted by Dr. Kunal Shet and Dr. Riddhi Rathi Shet to bring down the cost of dental solution at an affordable cost.</p>
                        </div>
                        <div className="flex gap-6 p-8 bg-off-white rounded-[40px]">
                            <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center flex-shrink-0">
                                <ShieldCheck className="text-white w-6 h-6" />
                            </div>
                            <p className="text-charcoal/70 leading-relaxed">In AVM Smiles platform, any Entrepreneur and/or Dental Professional can operate a Dental Clinic without the risk of operational losses and maximum prosperity.</p>
                        </div>
                        <div className="flex gap-6 p-8 bg-off-white rounded-[40px]">
                            <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center flex-shrink-0">
                                <Heart className="text-white w-6 h-6" />
                            </div>
                            <p className="text-charcoal/70 leading-relaxed">AVMSmiles will work on getting attention of common man as an honest brand which will help the Clinic to deliver various services at a discount.</p>
                        </div>
                    </div>
                    <div className="bg-charcoal text-white p-12 rounded-[60px] shadow-2xl">
                        <h3 className="display-text text-3xl mb-8">Join The AVMSmiles Network</h3>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input type="text" placeholder="Name" className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 outline-none focus:border-primary transition-colors" />
                                <input type="tel" placeholder="Contact Number" className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 outline-none focus:border-primary transition-colors" />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
            <AboutSection />
            <FAQSection />
        </div>
    );
}

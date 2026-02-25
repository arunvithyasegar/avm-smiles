import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PhoneCall, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from './ui';

const treatmentsData = [
    {
        id: "root-canal",
        title: "Root Canal Treatment",
        description: "Root Canal is a procedure which involves removal of the pulp to repair a decaying or infected tooth.",
        image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop",
        procedures: [
            { name: "Root Canal Treatment" },
            { name: "Re-Root Canal Treatment" }
        ]
    },
    {
        id: "dental-fillings",
        title: "Dental Fillings",
        description: "Dental fillings consist of either single or combinations of metals, plastics, glass, or other substances employed for the purpose of repairing or renewing teeth.",
        image: "https://images.unsplash.com/photo-1598256989800-fea5f86b72a4?q=80&w=800&auto=format&fit=crop",
        procedures: [
            { name: "Restoration - GIC / Composite" },
            { name: "Restoration - Nano hybrid Composite" },
            { name: "Inlays/Onlays" }
        ]
    },
    {
        id: "dental-crown",
        title: "Dental Crown",
        description: "A dental crown is a cap shaped like a tooth that is used to rehabilitate a tooth that is decayed, fractured, weakened, or has experienced significant wear.",
        image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop",
        procedures: [
            { name: "Metal Crown" },
            { name: "PFM Crowns (General)" },
            { name: "PFM Crowns (For Implant Prosthesis)" },
            { name: "Crowns - Zirconia (Metal Free)" },
            { name: "Crowns - Zirconia (Implant Prosthesis)" }
        ]
    },
    {
        id: "dental-bridges",
        title: "Dental Bridges",
        description: "Dental bridges serve as replacements for lost teeth, aiding in the restoration of chewing capability, improving one's aesthetics, and enhancing overall oral health.",
        image: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=800&auto=format&fit=crop",
        procedures: [
            { name: "Metal Bridge" },
            { name: "PFM Bridge" }
        ]
    },
    {
        id: "dentures",
        title: "Dentures",
        description: "Dentures are removable replacements for missing teeth and surrounding tissues, custom-made to restore your confident smile.",
        image: "https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=800&auto=format&fit=crop",
        procedures: [
            { name: "RPD- Cast Partial Denture" },
            { name: "Cast Partial Denture with Precision attachment" },
            { name: "Metal Based Complete Denture" }
        ]
    },
    {
        id: "extraction",
        title: "Wisdom Tooth Removal / Extraction",
        description: "Extraction of a tooth is the removal of a tooth from its socket in the jawbone, typically done due to severe decay, damage, infection, or impacted wisdom teeth.",
        image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop",
        procedures: [
            { name: "Extraction" },
            { name: "Extraction (Surgical)" }
        ]
    },
    {
        id: "implants",
        title: "Implants",
        description: "Revive your missing tooth with the best Implants. Dental implants provide a strong foundation for fixed or removable replacement teeth.",
        image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop",
        procedures: [
            { name: "Dental Implant", info: "Choose from 3 Brands and 13 Products." }
        ]
    }, {
        id: "aligners",
        title: "Aligners & Braces",
        description: "India's largest range of Aligners & Braces. Straighten your teeth effectively and discreetly with our modern orthodontic solutions.",
        image: "https://images.unsplash.com/photo-1598256989800-fea5f86b72a4?q=80&w=800&auto=format&fit=crop",
        procedures: [
            { name: "Aligners & Braces", info: "Choose from 8+ brands, 21+ products and 42 price points." }
        ]
    }
];

export const TreatmentsSection = () => {
    const [activeTab, setActiveTab] = useState(treatmentsData[0].id);

    return (
        <section className="bg-off-white py-24 pb-32">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-xs uppercase tracking-widest font-bold text-primary mb-4 block">Comprehensive Care</span>
                    <h1 className="display-text text-5xl md:text-7xl mb-6">Our Treatments, Products & Procedures</h1>
                    <p className="text-charcoal/60 max-w-2xl mx-auto text-lg">
                        Explore our wide range of world-class dental services designed to bring out your best smile with precision, comfort, and affordability.
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Category Sidebar */}
                    <div className="lg:w-1/3 flex-shrink-0">
                        <div className="sticky top-32 flex flex-col gap-2 p-6 bg-white rounded-3xl shadow-sm border border-charcoal/5">
                            <h3 className="text-[10px] uppercase font-bold tracking-widest text-charcoal/40 mb-4 px-4">Categories</h3>
                            {treatmentsData.map((category) => (
                                <button
                                    key={category.id}
                                    onClick={() => setActiveTab(category.id)}
                                    className={`text-left px-6 py-4 rounded-xl transition-all duration-300 font-medium ${activeTab === category.id
                                        ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-100'
                                        : 'text-charcoal/60 hover:bg-charcoal/5 hover:text-charcoal scale-95 origin-left'
                                        }`}
                                >
                                    {category.title}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Content Area */}
                    <div className="lg:w-2/3">
                        {treatmentsData.map((category) => (
                            <div
                                key={category.id}
                                className={activeTab === category.id ? 'block animate-fade-in' : 'hidden'}
                            >
                                <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-sm border border-charcoal/5 mb-8 overflow-hidden relative group">
                                    <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
                                        <img src={category.image} alt={category.title} className="w-full h-full object-cover object-right mix-blend-luminosity" />
                                        <div className="absolute inset-0 bg-gradient-to-r from-white to-transparent" />
                                    </div>

                                    <div className="relative z-10">
                                        <h2 className="display-text text-4xl mb-4">{category.title}</h2>
                                        <p className="text-charcoal/60 leading-relaxed mb-12 max-w-xl">
                                            {category.description}
                                        </p>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            {category.procedures.map((proc, idx) => (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 20 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: idx * 0.1 }}
                                                    key={idx}
                                                    className="bg-off-white rounded-3xl p-6 border border-charcoal/5 hover:border-primary/30 transition-colors group/card flex flex-col justify-between"
                                                >
                                                    <div>
                                                        <div className="flex justify-between items-start mb-4">
                                                            <div className="bg-white w-10 h-10 rounded-full flex items-center justify-center shadow-sm">
                                                                <CheckCircle2 className="w-5 h-5 text-primary" />
                                                            </div>
                                                            <span className="bg-green-100 text-green-700 text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full">
                                                                Upto 20% OFF
                                                            </span>
                                                        </div>
                                                        <h4 className="font-bold text-lg mb-2 text-charcoal">{proc.name}</h4>

                                                        {('info' in proc) && (proc as any).info && (
                                                            <div className="mb-6 text-sm text-charcoal/60 min-h-[48px]">
                                                                {(proc as any).info}
                                                            </div>
                                                        )}
                                                    </div>

                                                    <div className="space-y-3 mt-4 pt-4 border-t border-charcoal/5">
                                                        <button className="w-full text-left text-sm font-bold text-charcoal hover:text-primary transition-colors flex items-center justify-between group-hover/card:text-primary">
                                                            View details <ArrowRight className="w-4 h-4 ml-2" />
                                                        </button>
                                                        <Button variant="outline" className="w-full justify-center py-3 text-[10px]" showArrow={false}>
                                                            <PhoneCall className="w-3 h-3 mr-2" /> Get Free Call Back
                                                        </Button>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

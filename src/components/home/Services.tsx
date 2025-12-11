"use client";

import Card3D from "@/components/ui/Card3D";
import MagneticButton from "@/components/ui/MagneticButton";
import Image from "next/image";

const SERVICES = [
    { title: "Ultrasound", desc: "High-definition 3D/4D imaging for pregnancy and general diagnostics.", image: "/service_ultrasound.png" },
    { title: "Digital X-Ray", desc: "Low-radiation, high-clarity bone and chest imaging.", image: "/service_xray.png" },
    { title: "Pathology", desc: "Comprehensive blood tests with rapid turnaround time.", image: "/service_pathology.png" },
    { title: "HSG Test", desc: "Specialized, painless fallopian tube assessment.", featured: true, image: "/service_hsg.png" },
];

export default function Services() {
    return (
        <section className="py-32 container">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                <div>
                    <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">Our Services</h2>
                    <p className="text-text-secondary max-w-md text-lg">
                        Advanced technology meets expert interpretation.
                    </p>
                </div>
                <MagneticButton variant="outline">View All Services</MagneticButton>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {SERVICES.map((s, i) => (
                    <Card3D key={i} className={s.featured ? "border-accent-coral/30 bg-accent-coral/5" : ""}>
                        <div className="relative w-full h-40 mb-6 rounded-lg overflow-hidden">
                            <Image
                                src={s.image}
                                alt={s.title}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-transparent to-transparent opacity-80" />
                        </div>
                        <h3 className="text-2xl font-bold mb-2 group-hover:text-accent-teal transition-colors relative z-10">
                            {s.title}
                        </h3>
                        <p className="text-text-secondary text-sm leading-relaxed mb-6 relative z-10">
                            {s.desc}
                        </p>
                        <div className="flex items-center gap-2 text-accent-teal text-xs font-bold uppercase tracking-widest relative z-10">
                            <span>Learn More</span>
                            <span>→</span>
                        </div>
                    </Card3D>
                ))}
            </div>
        </section>
    );
}

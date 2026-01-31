"use client";

import React from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { Star } from "lucide-react";

const testimonials = [
    {
        name: "Alex Morgan",
        role: "Power Trader",
        text: "I saved over $500 last month just by swapping unused gift cards. The UI is absolutely stunning.",
        rating: 5,
    },
    {
        name: "Sarah Chen",
        role: "Fashion Blogger",
        text: "Finally a platform that feels trustworthy. The verification process is a game changer.",
        rating: 5,
    },
    {
        name: "James Wilson",
        role: "Tech Enthusiast",
        text: "SwapSave feels like the future. Fast, secure, and incredibly beautiful to use.",
        rating: 5,
    },
    {
        name: "Emily Davis",
        role: "Student",
        text: "Best way to get discounts on things I actually buy. Highly recommend!",
        rating: 4,
    },
];

export function Testimonials() {
    return (
        <section id="testimonials" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6 mb-12 text-center">
                <h2 className="text-3xl md:text-5xl font-black mb-4">Trusted by <span className="text-gradient-gold">Thousands</span></h2>
                <p className="text-white/40">Join the community of smart savers.</p>
            </div>

            {/* Marquee Wrapper */}
            <div className="relative flex overflow-x-hidden group">
                <div className="flex animate-marquee gap-6 whitespace-nowrap py-4">
                    {[...testimonials, ...testimonials].map((t, i) => (
                        <GlassCard key={i} className="w-[350px] md:w-[400px] p-8 flex-shrink-0 whitespace-normal">
                            <div className="flex gap-1 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={`w-4 h-4 ${i < t.rating ? "text-primary fill-primary" : "text-gray-600"}`} />
                                ))}
                            </div>
                            <p className="text-white/80 mb-6 italic">&quot;{t.text}&quot;</p>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-surface-hover border border-white/10 flex items-center justify-center font-bold text-white/50">
                                    {t.name[0]}
                                </div>
                                <div>
                                    <h4 className="font-bold text-sm">{t.name}</h4>
                                    <p className="text-xs text-white/30">{t.role}</p>
                                </div>
                            </div>
                        </GlassCard>
                    ))}
                </div>

                <div className="absolute top-0 flex animate-marquee2 gap-6 whitespace-nowrap py-4 aria-hidden">
                    {[...testimonials, ...testimonials].map((t, i) => (
                        <GlassCard key={`clone-${i}`} className="w-[350px] md:w-[400px] p-8 flex-shrink-0 whitespace-normal">
                            <div className="flex gap-1 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={`w-4 h-4 ${i < t.rating ? "text-primary fill-primary" : "text-gray-600"}`} />
                                ))}
                            </div>
                            <p className="text-white/80 mb-6 italic">&quot;{t.text}&quot;</p>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-surface-hover border border-white/10 flex items-center justify-center font-bold text-white/50">
                                    {t.name[0]}
                                </div>
                                <div>
                                    <h4 className="font-bold text-sm">{t.name}</h4>
                                    <p className="text-xs text-white/30">{t.role}</p>
                                </div>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </section>
    );
}

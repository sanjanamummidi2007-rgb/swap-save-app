"use client";

import React from "react";
import { motion } from "framer-motion";
import { Upload, Repeat, Wallet } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";

const steps = [
    {
        id: 1,
        title: "Upload Your Coupon",
        description: "Simply upload the details of your unused discount code or gift card. Verify its validity instantly.",
        icon: <Upload className="w-8 h-8 text-primary" />,
    },
    {
        id: 2,
        title: "Find a Swap",
        description: "Browse thousands of premium offers or let our smart matching algorithm find the perfect trade for you.",
        icon: <Repeat className="w-8 h-8 text-primary" />,
    },
    {
        id: 3,
        title: "Save Instantly",
        description: "Complete the secure trade and get the discount you actually need. No waste, just savings.",
        icon: <Wallet className="w-8 h-8 text-primary" />,
    },
];

export function HowItWorks() {
    return (
        <section id="how-it-works" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16 space-y-4"
                >
                    <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
                        Effortless Savings flow
                    </h2>
                    <p className="text-white/40 max-w-2xl mx-auto">
                        From unused asset to liquid value in three simple steps.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-[2px] bg-gradient-to-r from-transparent via-primary/30 to-transparent -z-10" />

                    {steps.map((step, index) => (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                        >
                            <GlassCard hoverEffect className="h-full flex flex-col items-center text-center pt-8 border-primary/10">
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-800 to-black border border-primary/20 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(212,175,55,0.1)] relative z-10">
                                    {step.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                                <p className="text-white/50 text-sm leading-relaxed">
                                    {step.description}
                                </p>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

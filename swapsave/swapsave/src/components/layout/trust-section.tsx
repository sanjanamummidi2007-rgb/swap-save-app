"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Lock, Search, RefreshCw } from "lucide-react";

const trustFeatures = [
    {
        title: "Verified Coupons",
        desc: "AI-driven validation ensures every code is active and authentic.",
        icon: <ShieldCheck className="w-8 h-8 text-emerald-green" />,
        stat: "100% Valid"
    },
    {
        title: "Secure Payments",
        desc: "Funds are held in escrow until the buyer successfully redeems the code.",
        icon: <Lock className="w-8 h-8 text-neon-gold" />,
        stat: "256-bit Encrypted"
    },
    {
        title: "Anti-Fraud Checks",
        desc: "Real-time monitoring detects and blocks suspicious activity instantly.",
        icon: <Search className="w-8 h-8 text-electric-purple" />,
        stat: "24/7 Monitoring"
    },
    {
        title: "Instant Refunds",
        desc: "If a code doesn't work, you get your money back. No questions asked.",
        icon: <RefreshCw className="w-8 h-8 text-blue-400" />,
        stat: "Buyer Protection"
    }
];

export function TrustSection() {
    return (
        <section className="py-32 relative bg-black/80">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Visual Graphic */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-purple-500/20 blur-[100px] rounded-full" />
                        <div className="relative z-10 grid grid-cols-2 gap-6">
                            {trustFeatures.map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="p-6 bg-surface/50 backdrop-blur-md rounded-2xl border border-white/5 hover:border-primary/30 transition-colors"
                                >
                                    <div className="mb-4">{item.icon}</div>
                                    <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                                    <p className="text-xs text-white/60 font-mono uppercase tracking-wider">{item.stat}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Text Content */}
                    <div className="space-y-8">
                        <h2 className="text-4xl md:text-5xl font-black">
                            Trade with <br />
                            <span className="text-gradient-gold">Absolute Confidence</span>
                        </h2>
                        <p className="text-lg text-white/50 leading-relaxed">
                            We&apos;ve built the most secure digital asset exchange on the market. Our triple-layer protection system ensures that every user, trade, and transaction is verified and safe.
                        </p>

                        <div className="space-y-4">
                            {["Bank-Level Security Protocols", "Identity Verification for Sellers", "Dispute Resolution Center"].map((txt, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-emerald-green/20 flex items-center justify-center">
                                        <ShieldCheck className="w-3 h-3 text-emerald-green" />
                                    </div>
                                    <span className="text-white/80">{txt}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

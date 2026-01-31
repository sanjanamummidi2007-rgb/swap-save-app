"use client";

import React from "react";
import { motion } from "framer-motion";
import { Coffee, ShoppingBag, Plane, Film, Smartphone, Activity, Car, ShoppingCart, ArrowUpRight } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import Link from "next/link";

const categories = [
    {
        title: "Food & Dining",
        count: "1.2k+ Coupons",
        icon: <Coffee className="w-6 h-6" />,
        color: "text-orange-400",
        bg: "bg-orange-400/10",
        href: "/category/food-dining"
    },
    {
        title: "Fashion",
        count: "850+ Coupons",
        icon: <ShoppingBag className="w-6 h-6" />,
        color: "text-pink-400",
        bg: "bg-pink-400/10",
        href: "/category/fashion"
    },
    {
        title: "Travel",
        count: "500+ Deals",
        icon: <Plane className="w-6 h-6" />,
        color: "text-blue-400",
        bg: "bg-blue-400/10",
        href: "/category/travel"
    },
    {
        title: "Entertainment",
        count: "300+ Codes",
        icon: <Film className="w-6 h-6" />,
        color: "text-purple-400",
        bg: "bg-purple-400/10",
        href: "/category/entertainment"
    },
    {
        title: "Electronics",
        count: "450+ Items",
        icon: <Smartphone className="w-6 h-6" />,
        color: "text-cyan-400",
        bg: "bg-cyan-400/10",
        href: "/category/electronics"
    },
    {
        title: "Wellness",
        count: "200+ Offers",
        icon: <Activity className="w-6 h-6" />,
        color: "text-emerald-400",
        bg: "bg-emerald-400/10",
        href: "/category/wellness"
    },
    {
        title: "Transport",
        count: "150+ Rides",
        icon: <Car className="w-6 h-6" />,
        color: "text-yellow-400",
        bg: "bg-yellow-400/10",
        href: "/category/transport"
    },
    {
        title: "Groceries",
        count: "900+ Coupons",
        icon: <ShoppingCart className="w-6 h-6" />,
        color: "text-lime-400",
        bg: "bg-lime-400/10",
        href: "/category/groceries"
    }
];

export function FeaturesSection() {
    return (
        <section id="categories" className="py-32 relative bg-black/50 overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center max-w-2xl mx-auto mb-20"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-6">
                        <span className="w-2 h-2 rounded-full bg-neon-gold animate-pulse" />
                        <span className="text-[10px] uppercase tracking-widest text-white/60">Live Marketplace</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6">
                        Explore <span className="text-gradient-gold">Categories</span>
                    </h2>
                    <p className="text-white/50 text-lg">
                        Dive into our expertly curated collections of premium digital assets. Find exactly what you need in seconds.
                    </p>
                </motion.div>

                {/* Antigravity Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {categories.map((cat, i) => (
                        <Link href={cat.href} key={i}>
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.05 }}
                            >
                                <GlassCard
                                    className="p-6 h-full group hover:border-primary/30 transition-all duration-500 cursor-pointer"
                                    hoverEffect
                                >
                                    <div className="flex justify-between items-start mb-6">
                                        <div className={`w-14 h-14 rounded-2xl ${cat.bg} flex items-center justify-center ${cat.color} group-hover:scale-110 transition-transform duration-500`}>
                                            {cat.icon}
                                        </div>
                                        <div className="w-8 h-8 rounded-full border border-white/5 flex items-center justify-center text-white/30 group-hover:text-white group-hover:bg-white/10 transition-colors">
                                            <ArrowUpRight className="w-4 h-4" />
                                        </div>
                                    </div>

                                    <h3 className="text-xl font-bold mb-2 text-white group-hover:text-primary transition-colors">{cat.title}</h3>
                                    <p className="text-sm text-white/40 group-hover:text-white/60 transition-colors">{cat.count}</p>

                                    <div className="mt-6 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                                        <motion.div
                                            className="h-full bg-gradient-to-r from-primary to-neon-gold"
                                            initial={{ x: "-100%" }}
                                            whileHover={{ x: "0%" }}
                                            transition={{ duration: 0.4 }}
                                        />
                                    </div>
                                </GlassCard>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { ArrowRight, Zap, ShieldCheck, Tag, Sparkles } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollY } = useScroll();

    // Parallax & Antigravity Effects
    const y1 = useTransform(scrollY, [0, 500], [0, -150]);
    const y2 = useTransform(scrollY, [0, 500], [0, -80]);
    const rotate1 = useTransform(scrollY, [0, 500], [-5, 10]);
    const rotate2 = useTransform(scrollY, [0, 500], [10, -5]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    // Mouse Move Parallax (Subtle)
    // In a real implementation we would track mouse position here

    return (
        <section ref={containerRef} className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#1a1a1a] via-[#0B0B0B] to-[#0B0B0B]">
            {/* Ambient Background Particles */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] animate-pulse-slow" />
                <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-electric-purple/10 rounded-full blur-[150px] animate-pulse-slow" style={{ animationDelay: '1s' }} />

                {/* Floating specks */}
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-white/20 rounded-full"
                        initial={{
                            x: Math.random() * 1000,
                            y: Math.random() * 800,
                            opacity: Math.random() * 0.5
                        }}
                        animate={{
                            y: [null, Math.random() * -100],
                            opacity: [null, 0, 1, 0]
                        }}
                        transition={{
                            duration: Math.random() * 10 + 10,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                    />
                ))}
            </div>

            <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="space-y-10"
                >
                    <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass border-primary/20 hover:border-neon-gold/50 transition-colors group cursor-default">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-gold opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-neon-gold"></span>
                        </span>
                        <span className="text-xs font-bold text-primary tracking-widest uppercase group-hover:text-neon-gold transition-colors">The Future of Coupon Trading</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[1] select-none">
                        Swap What <br />
                        <span className="text-white/20">You Don&apos;t Need.</span> <br />
                        <span className="text-gradient-gold relative">
                            Save Where
                            <Sparkles className="w-8 h-8 text-neon-gold absolute -top-4 -right-8 animate-pulse" />
                        </span> <br />
                        You Want.
                    </h1>

                    <p className="text-xl text-white/50 max-w-xl leading-relaxed font-light">
                        A smart marketplace to buy, sell, or swap unused coupons instantly. Join the <span className="text-white font-semibold">zero-waste</span> economy.
                    </p>

                    <div className="flex flex-wrap items-center gap-6">
                        <Link href="/dashboard/market">
                            <Button size="xl" className="text-lg px-10 h-16 rounded-2xl bg-primary text-black hover:bg-neon-gold hover:scale-105 transition-all shadow-[0_0_30px_rgba(212,175,55,0.3)]">
                                Browse Coupons
                            </Button>
                        </Link>
                        <Link href="/dashboard/upload">
                            <Button variant="glass" size="xl" className="text-lg px-10 h-16 rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all">
                                Sell Your Coupon
                            </Button>
                        </Link>
                    </div>

                    <div className="flex items-center gap-6 pt-8 border-t border-white/5">
                        <div className="flex -space-x-5">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="w-12 h-12 rounded-full bg-surface border-2 border-[#0B0B0B] flex items-center justify-center overflow-hidden">
                                    <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900" />
                                </div>
                            ))}
                            <div className="w-12 h-12 rounded-full bg-neon-gold flex items-center justify-center text-xs font-bold text-black border-2 border-[#0B0B0B]">+5k</div>
                        </div>
                        <div className="text-sm">
                            <div className="flex items-center gap-1 text-neon-gold font-bold">
                                ★★★★★ <span className="text-white/40 font-normal ml-2">4.9/5 Rating</span>
                            </div>
                            <p className="text-white/30">Trusted by top traders</p>
                        </div>
                    </div>
                </motion.div>

                {/* HERO GRAPHIC: Antigravity Floating Cards */}
                <motion.div style={{ opacity }} className="relative h-[800px] hidden lg:block perspective-1000">

                    {/* Main Card (Nike) */}
                    <motion.div
                        style={{ y: y1, rotate: rotate1 }}
                        className="absolute top-20 right-20 z-20 w-[380px]"
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1.2, delay: 0.2 }}
                    >
                        <GlassCard className="p-8 bg-gradient-to-br from-gray-900/90 to-black/90 border-primary/30 shadow-[0_20px_50px_rgba(0,0,0,0.5)] !backdrop-blur-xl">
                            <div className="flex justify-between items-start mb-10">
                                <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-lg">
                                    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="black"><path d="M21 8.719L7.836 14.303C6.74 14.768 5.818 15 5.075 15c-.836 0-1.445-.295-1.819-.884-.485-.77-.468-1.73.047-2.509.524-.793 1.26-1.287 2.064-1.39.29-.037.602-.03.953.02L21 8.72z" /></svg>
                                </div>
                                <span className="px-3 py-1 bg-neon-gold/10 text-neon-gold border border-neon-gold/20 rounded-lg text-xs font-bold tracking-wider uppercase">
                                    Selling
                                </span>
                            </div>
                            <h3 className="text-3xl font-black mb-2 text-white">Nike Store</h3>
                            <div className="flex items-baseline gap-2 mb-6">
                                <span className="text-4xl font-bold text-neon-gold">50% OFF</span>
                                <span className="text-white/40 line-through">$100.00</span>
                            </div>

                            <div className="flex items-center justify-between text-sm text-white/50 pt-6 border-t border-white/10">
                                <div className="flex items-center gap-2">
                                    <ShieldCheck className="w-4 h-4 text-emerald-green" /> Verified
                                </div>
                                <span>Expires in 2d 5h</span>
                            </div>
                        </GlassCard>
                    </motion.div>

                    {/* Secondary Card (Amazon) */}
                    <motion.div
                        style={{ y: y2, rotate: rotate2 }}
                        className="absolute top-60 right-[-20px] z-10 w-[340px]"
                        initial={{ y: 150, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1.2, delay: 0.4 }}
                    >
                        <GlassCard className="p-6 bg-gradient-to-br from-gray-900/80 to-black/80 border-white/10 !backdrop-blur-md">
                            <div className="flex justify-between items-start mb-8">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center shadow-lg text-white font-bold text-xl">
                                    A
                                </div>
                                <span className="px-3 py-1 bg-electric-purple/10 text-electric-purple border border-electric-purple/20 rounded-lg text-xs font-bold tracking-wider uppercase">
                                    Swapping
                                </span>
                            </div>
                            <h3 className="text-2xl font-bold mb-1 text-white">Amazon Gift</h3>
                            <p className="text-white/40 mb-4 font-mono">$50.00 Value</p>

                            <div className="space-y-3">
                                <div className="flex items-center gap-3 text-sm text-white/60">
                                    <div className="w-2 h-2 rounded-full bg-emerald-green animate-pulse" />
                                    <span>Looking for: Spotify</span>
                                </div>
                            </div>
                        </GlassCard>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <span className="text-[10px] uppercase tracking-widest text-white/30">Scroll to Explore</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
            </motion.div>
        </section>
    );
}

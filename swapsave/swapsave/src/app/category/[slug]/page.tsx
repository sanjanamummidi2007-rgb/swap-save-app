"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CouponCard } from "@/components/dashboard/coupon-card";
import { Search, Filter, SlidersHorizontal, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

// Mock Data (in real app, fetch based on slug)
const mockCoupons = Array(12).fill(null).map((_, i) => ({
    id: i,
    brand: ["Uber Eats", "Amazon", "Nike", "Sephora"][i % 4],
    code: "CODE123",
    discount: ["50% OFF", "$25 Gift", "20% OFF", "$100 Credit"][i % 4],
    expiry: "2 Days",
    category: "category",
    status: "active" as const
}));

export default function CategoryPage() {
    const params = useParams();
    const categoryName = (params.slug as string)?.replace("-", " ") || "Category";
    const [activeTab, setActiveTab] = useState("buy");

    return (
        <div className="min-h-screen bg-black text-white p-8 pt-32">
            <div className="container mx-auto">
                <Link href="/" className="inline-flex items-center text-white/50 hover:text-white mb-8 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
                </Link>

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
                    <div>
                        <h1 className="text-4xl md:text-6xl font-black capitalize mb-2">{categoryName}</h1>
                        <p className="text-white/40 text-lg">Browse premium deals and offers</p>
                    </div>
                </div>

                {/* Smart Search Bar */}
                <GlassCard className="mb-12 sticky top-24 z-30 p-4 flex flex-col md:flex-row gap-4 items-center">
                    <div className="relative flex-1 w-full">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                        <input
                            className="w-full bg-surface border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-white/30 focus:outline-none focus:border-primary/50 transition-all"
                            placeholder="Search brands, discounts..."
                        />
                    </div>

                    {/* Toggles */}
                    <div className="flex items-center bg-surface rounded-xl p-1 border border-white/5">
                        {["buy", "sell", "swap"].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-6 py-2 rounded-lg text-sm font-bold uppercase tracking-wider transition-all ${activeTab === tab
                                        ? "bg-primary text-black shadow-lg"
                                        : "text-white/40 hover:text-white"
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <Button variant="outline" className="border-white/10 h-12 w-12 p-0">
                        <SlidersHorizontal className="w-5 h-5" />
                    </Button>
                </GlassCard>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {mockCoupons.map((coupon, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.05 }}
                        >
                            <CouponCard coupon={{ ...coupon, category: categoryName }} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}

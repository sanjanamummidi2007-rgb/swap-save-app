"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { Search, Filter, ArrowLeftRight } from "lucide-react";
import { motion } from "framer-motion";

const marketCoupons = [
    { id: 1, brand: "Apple", discount: "$50 Gift Card", price: "$40", user: "tech_guru", category: "Electronics" },
    { id: 2, brand: "Sephora", discount: "20% Off", price: "$10", user: "beauty_queen", category: "Beauty" },
    { id: 3, brand: "Starbucks", discount: "$25 Credit", price: "$20", user: "coffee_lover", category: "Food" },
    { id: 4, brand: "Steam", discount: "$100 Wallet", price: "$85", user: "gamer_pro", category: "Gaming" },
    { id: 5, brand: "Adidas", discount: "30% Off Storewide", price: "$15", user: "sporty_spice", category: "Fashion" },
    { id: 6, brand: "Uber", discount: "$20 Ride Pass", price: "$15", user: "city_traveller", category: "Travel" },
];

export default function MarketPage() {
    const [filter, setFilter] = useState("All");

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold">Swap Market</h1>
                    <p className="text-white/40 text-sm">Find the best deals or swap your coupons</p>
                </div>

                <div className="flex gap-2">
                    <div className="relative w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                        <Input placeholder="Search brands..." className="pl-10 h-10 bg-white/5 border-white/10" />
                    </div>
                    <Button variant="outline" size="icon" className="h-10 w-10 border-white/10">
                        <Filter className="w-4 h-4" />
                    </Button>
                </div>
            </div>

            {/* Categories */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {["All", "Fashion", "Electronics", "Food", "Travel", "Gaming", "Beauty"].map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors whitespace-nowrap ${filter === cat
                                ? "bg-primary text-black border-primary"
                                : "bg-white/5 text-white/60 border-white/10 hover:bg-white/10"
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
                {marketCoupons.map((item, i) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                    >
                        <GlassCard hoverEffect className="relative group">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold">
                                        {item.brand[0]}
                                    </div>
                                    <div>
                                        <h3 className="font-bold">{item.brand}</h3>
                                        <p className="text-[10px] text-white/40 uppercase tracking-wider">{item.category}</p>
                                    </div>
                                </div>
                                <div className="bg-primary/10 text-primary px-2 py-1 rounded text-xs font-bold">
                                    {item.price}
                                </div>
                            </div>

                            <p className="text-xl font-bold mb-6 text-white/90">{item.discount}</p>

                            <div className="flex items-center justify-between text-xs text-white/40 mb-4 px-2">
                                <span>Seller: @{item.user}</span>
                                <span className="text-green-400">98% Match</span>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <Button variant="secondary" size="sm" className="w-full">
                                    Buy Now
                                </Button>
                                <Button variant="primary" size="sm" className="w-full">
                                    <ArrowLeftRight className="w-3 h-3 mr-2" /> Swap
                                </Button>
                            </div>
                        </GlassCard>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

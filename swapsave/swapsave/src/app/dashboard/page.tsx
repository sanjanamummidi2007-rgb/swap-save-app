"use client";

import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, TrendingUp, Ticket, Clock } from "lucide-react";

export default function DashboardOverview() {
    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Welcome & Quick Stats */}
            <div className="flex flex-col md:flex-row gap-6">
                {/* Wallet Card */}
                <GlassCard className="flex-1 p-8 bg-gradient-to-br from-primary/20 to-black border-primary/20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-32 bg-primary/20 blur-[100px] rounded-full pointer-events-none" />
                    <div className="relative z-10">
                        <h3 className="text-white/50 text-sm font-medium mb-1">Total Savings</h3>
                        <div className="text-4xl font-bold mb-4 flex items-end gap-2">
                            $1,240.50
                            <span className="text-sm font-normal text-green-400 mb-1 flex items-center gap-1 bg-green-500/10 px-2 py-0.5 rounded-full">
                                <TrendingUp className="w-3 h-3" /> +12%
                            </span>
                        </div>
                        <div className="flex gap-3">
                            <Button size="sm" className="bg-white text-black hover:bg-white/90">Withdraw</Button>
                            <Button size="sm" variant="glass">Top Up</Button>
                        </div>
                    </div>
                </GlassCard>

                {/* Stats Grid */}
                <div className="flex-1 grid grid-cols-2 gap-4">
                    <GlassCard className="p-6 flex flex-col justify-between">
                        <Ticket className="w-8 h-8 text-blue-400 mb-4 bg-blue-500/10 p-1.5 rounded-lg" />
                        <div>
                            <h4 className="text-2xl font-bold">12</h4>
                            <p className="text-xs text-white/40">Active Coupons</p>
                        </div>
                    </GlassCard>
                    <GlassCard className="p-6 flex flex-col justify-between">
                        <Clock className="w-8 h-8 text-orange-400 mb-4 bg-orange-500/10 p-1.5 rounded-lg" />
                        <div>
                            <h4 className="text-2xl font-bold">3</h4>
                            <p className="text-xs text-white/40">Expiring Soon</p>
                        </div>
                    </GlassCard>
                </div>
            </div>

            {/* Recent Activity */}
            <div>
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold">Recent Trade Requests</h3>
                    <Button variant="ghost" size="sm" className="text-xs">View All</Button>
                </div>

                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <GlassCard key={i} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-surface border border-white/10 flex items-center justify-center">
                                    <span className="font-bold text-lg">N</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-sm">Nike Store Coupon</h4>
                                    <p className="text-xs text-white/40">Requested by @alex_trader</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="text-right mr-4">
                                    <p className="text-sm font-bold text-gradient-gold">$50.00</p>
                                    <p className="text-xs text-white/30">Value</p>
                                </div>
                                <Button size="sm" variant="primary">Accept</Button>
                                <Button size="sm" variant="ghost" className="text-white/40 hover:text-red-400">Decline</Button>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </div>
    );
}

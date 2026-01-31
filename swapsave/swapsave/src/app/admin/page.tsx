"use client";

import { GlassCard } from "@/components/ui/glass-card";
import { Users, Ticket, AlertTriangle, TrendingUp } from "lucide-react";

export default function AdminDashboard() {
    return (
        <div className="space-y-8">
            <h1 className="text-2xl font-bold">System Overview</h1>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <GlassCard className="p-6">
                    <div className="flex justify-between items-start mb-4">
                        <Users className="w-6 h-6 text-blue-400" />
                        <span className="text-xs text-green-400 flex items-center gap-1 bg-green-500/10 px-1.5 rounded">+12%</span>
                    </div>
                    <h3 className="text-2xl font-bold">2,543</h3>
                    <p className="text-xs text-white/40">Total Users</p>
                </GlassCard>

                <GlassCard className="p-6">
                    <div className="flex justify-between items-start mb-4">
                        <Ticket className="w-6 h-6 text-primary" />
                        <span className="text-xs text-green-400 flex items-center gap-1 bg-green-500/10 px-1.5 rounded">+5%</span>
                    </div>
                    <h3 className="text-2xl font-bold">856</h3>
                    <p className="text-xs text-white/40">Active Coupons</p>
                </GlassCard>

                <GlassCard className="p-6">
                    <div className="flex justify-between items-start mb-4">
                        <TrendingUp className="w-6 h-6 text-green-400" />
                        <span className="text-xs text-green-400 flex items-center gap-1 bg-green-500/10 px-1.5 rounded">+24%</span>
                    </div>
                    <h3 className="text-2xl font-bold">$12.4k</h3>
                    <p className="text-xs text-white/40">Volume (24h)</p>
                </GlassCard>

                <GlassCard className="p-6 border-red-500/20 bg-red-500/5">
                    <div className="flex justify-between items-start mb-4">
                        <AlertTriangle className="w-6 h-6 text-red-400" />
                        <span className="text-xs text-red-400 flex items-center gap-1 bg-red-500/10 px-1.5 rounded">Action Req</span>
                    </div>
                    <h3 className="text-2xl font-bold text-red-400">14</h3>
                    <p className="text-xs text-white/40">Pending Approvals</p>
                </GlassCard>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <GlassCard className="p-6 h-[300px] flex items-center justify-center border-dashed border-white/10">
                    <p className="text-white/30">Traffic Analytics Chart Placeholder</p>
                </GlassCard>
                <GlassCard className="p-6 h-[300px] flex items-center justify-center border-dashed border-white/10">
                    <p className="text-white/30">User Growth Chart Placeholder</p>
                </GlassCard>
            </div>
        </div>
    );
}

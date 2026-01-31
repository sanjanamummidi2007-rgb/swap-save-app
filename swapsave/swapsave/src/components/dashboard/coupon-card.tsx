"use client";

import { GlassCard } from "@/components/ui/glass-card";
import { Clock, MoreVertical, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CouponProps {
    brand: string;
    code: string;
    discount: string;
    expiry: string;
    category: string;
    status: "active" | "expired" | "pending";
}

export function CouponCard({ coupon }: { coupon: CouponProps }) {
    return (
        <GlassCard hoverEffect className="relative group overflow-hidden">
            {/* Status indicator */}
            <div className={`absolute top-0 right-0 px-3 py-1 text-[10px] uppercase font-bold rounded-bl-xl ${coupon.status === "active" ? "bg-green-500/20 text-green-400" :
                    coupon.status === "pending" ? "bg-yellow-500/20 text-yellow-400" : "bg-red-500/20 text-red-400"
                }`}>
                {coupon.status}
            </div>

            <div className="flex justify-between items-start mb-4 mt-2">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center font-bold text-lg border border-white/10">
                    {coupon.brand[0]}
                </div>
                <button className="text-white/30 hover:text-white">
                    <MoreVertical className="w-4 h-4" />
                </button>
            </div>

            <h3 className="text-lg font-bold truncate">{coupon.brand}</h3>
            <p className="text-2xl font-black text-gradient-gold mb-1">{coupon.discount}</p>
            <p className="text-xs text-white/40 mb-4">{coupon.category}</p>

            <div className="bg-black/40 rounded-lg p-3 flex items-center justify-between mb-4 border border-white/5 group-hover:border-primary/20 transition-colors">
                <code className="text-sm font-mono tracking-widest text-white/80">{coupon.code.replace(/./g, '•').slice(0, 8)}</code>
                <Button size="icon" variant="ghost" className="h-6 w-6 text-white/40 hover:text-primary">
                    <Copy className="w-3 h-3" />
                </Button>
            </div>

            <div className="flex items-center gap-2 text-xs text-white/30">
                <Clock className="w-3 h-3" /> Expires: {coupon.expiry}
            </div>
        </GlassCard>
    );
}

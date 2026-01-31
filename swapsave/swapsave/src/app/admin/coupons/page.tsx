"use client";

import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Check, X, Eye } from "lucide-react";

export default function AdminCoupons() {
    const pendingCoupons = [
        { id: 1, brand: "Sephora", user: "jane_doe", discount: "15% Off", date: "2 mins ago" },
        { id: 2, brand: "Steam", user: "gamer_xc", discount: "$50 Card", date: "15 mins ago" },
        { id: 3, brand: "Nike", user: "run_fast", discount: "Promo Code", date: "1 hour ago" },
    ];

    return (
        <div className="space-y-8">
            <h1 className="text-2xl font-bold">Coupon Moderation</h1>

            <div className="space-y-4">
                {pendingCoupons.map((coupon) => (
                    <GlassCard key={coupon.id} className="p-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-lg bg-surface border border-white/10 flex items-center justify-center font-bold">
                                {coupon.brand[0]}
                            </div>
                            <div>
                                <h4 className="font-bold">{coupon.brand} - {coupon.discount}</h4>
                                <p className="text-xs text-white/40">Uploaded by @{coupon.user} • {coupon.date}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <Button size="icon" variant="ghost">
                                <Eye className="w-4 h-4" />
                            </Button>
                            <Button size="icon" className="bg-green-500/10 text-green-400 hover:bg-green-500/20 border-green-500/20">
                                <Check className="w-4 h-4" />
                            </Button>
                            <Button size="icon" className="bg-red-500/10 text-red-400 hover:bg-red-500/20 border-red-500/20">
                                <X className="w-4 h-4" />
                            </Button>
                        </div>
                    </GlassCard>
                ))}
            </div>
        </div>
    );
}

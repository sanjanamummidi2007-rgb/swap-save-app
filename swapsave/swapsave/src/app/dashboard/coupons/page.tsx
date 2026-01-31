"use client";

import { Button } from "@/components/ui/button";
import { CouponCard } from "@/components/dashboard/coupon-card";
import { Plus } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const mockCoupons = [
    { id: 1, brand: "Uber Eats", code: "UBER50", discount: "50% OFF", expiry: "2 Days", category: "Food", status: "active" as const },
    { id: 2, brand: "Amazon", code: "AMZ20", discount: "$20 OFF", expiry: "1 Week", category: "Shopping", status: "active" as const },
    { id: 3, brand: "Netflix", code: "NFLX1M", discount: "1 Month", expiry: "Today", category: "Entertainment", status: "pending" as const },
    { id: 4, brand: "Nike", code: "JUSTDOIT", discount: "25% OFF", expiry: "Expired", category: "Fashion", status: "expired" as const },
];

export default function CouponsPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">My Coupons</h1>
                    <p className="text-white/40 text-sm">Manage and trade your digital assets</p>
                </div>
                <Link href="/dashboard/upload">
                    <Button>
                        <Plus className="w-4 h-4 mr-2" /> Upload New
                    </Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {mockCoupons.map((coupon, i) => (
                    <motion.div
                        key={coupon.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                    >
                        <CouponCard coupon={coupon} />
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

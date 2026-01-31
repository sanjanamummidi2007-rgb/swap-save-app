"use client";

import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ArrowDownLeft, CreditCard, History } from "lucide-react";
import Image from "next/image";

export default function WalletPage() {
    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="text-2xl font-bold">Digital Wallet</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Balance Card */}
                <div className="relative h-64 rounded-2xl bg-gradient-to-br from-primary to-yellow-600 p-8 shadow-2xl shadow-primary/20 overflow-hidden flex flex-col justify-between text-black">
                    <div className="absolute top-0 right-0 p-32 bg-white/20 blur-[80px] rounded-full pointer-events-none" />

                    <div className="relative z-10 flex justify-between items-start">
                        <div>
                            <p className="font-medium opacity-70">Total Balance</p>
                            <h2 className="text-4xl font-black mt-1">$1,240.50</h2>
                        </div>
                        <CreditCard className="w-8 h-8 opacity-50" />
                    </div>

                    <div className="relative z-10">
                        <p className="font-mono opacity-60 mb-2">**** **** **** 4291</p>
                        <div className="flex justify-between items-end">
                            <p className="font-medium">SwapSave Elite</p>
                            <div className="h-8 w-12 relative opacity-80">
                                <Image src="/chip.png" alt="Chip" fill className="object-contain" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <GlassCard className="p-6 flex flex-col items-center justify-center gap-3 cursor-pointer hover:bg-white/5 transition-colors">
                            <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center text-green-400">
                                <ArrowDownLeft className="w-6 h-6" />
                            </div>
                            <span className="font-bold">Deposit</span>
                        </GlassCard>
                        <GlassCard className="p-6 flex flex-col items-center justify-center gap-3 cursor-pointer hover:bg-white/5 transition-colors">
                            <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center text-red-400">
                                <ArrowUpRight className="w-6 h-6" />
                            </div>
                            <span className="font-bold">Withdraw</span>
                        </GlassCard>
                    </div>

                    <GlassCard className="p-6">
                        <h3 className="font-bold mb-4 flex items-center gap-2">
                            <History className="w-4 h-4 text-primary" /> Recent Transactions
                        </h3>
                        <div className="space-y-4">
                            {[
                                { name: "Sold Nike Coupon", date: "Today, 10:23 AM", amount: "+$40.00", type: "in" },
                                { name: "Bought Amazon Card", date: "Yesterday, 4:12 PM", amount: "-$20.00", type: "out" },
                                { name: "Deposit", date: "Oct 24, 2023", amount: "+$100.00", type: "in" },
                            ].map((tx, i) => (
                                <div key={i} className="flex items-center justify-between text-sm">
                                    <div>
                                        <p className="font-medium">{tx.name}</p>
                                        <p className="text-white/30 text-xs">{tx.date}</p>
                                    </div>
                                    <span className={tx.type === "in" ? "text-green-400" : "text-white"}>
                                        {tx.amount}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </GlassCard>
                </div>
            </div>
        </div>
    );
}

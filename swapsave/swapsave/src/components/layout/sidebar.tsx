"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { LayoutDashboard, Wallet, Ticket, Repeat, Settings, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
    { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
    { icon: Ticket, label: "My Coupons", href: "/dashboard/coupons" },
    { icon: Repeat, label: "Swap Market", href: "/dashboard/market" },
    { icon: Wallet, label: "Wallet", href: "/dashboard/wallet" },
    { icon: Settings, label: "Settings", href: "/dashboard/settings" },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 bg-background border-r border-white/5 flex flex-col z-40 hidden lg:flex">
            <div className="p-8">
                <Link href="/" className="flex items-center gap-2 mb-8">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-yellow-200 flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.5)]">
                        <span className="text-black font-bold">S</span>
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white">SwapSave</span>
                </Link>
            </div>

            <nav className="flex-1 px-4 space-y-2">
                {menuItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link key={item.href} href={item.href}>
                            <div
                                className={cn(
                                    "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
                                    isActive ? "text-white" : "text-white/50 hover:text-white hover:bg-white/5"
                                )}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="activeTab"
                                        className="absolute inset-0 bg-primary/10 border border-primary/20 rounded-xl"
                                        initial={false}
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                                <item.icon className={cn("w-5 h-5 relative z-10", isActive ? "text-primary" : "text-white/50 group-hover:text-primary")} />
                                <span className="relative z-10 font-medium">{item.label}</span>
                            </div>
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-white/5">
                <button className="flex items-center gap-3 px-4 py-3 text-white/50 hover:text-red-400 transition-colors w-full rounded-xl hover:bg-red-500/10">
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium">Sign Out</span>
                </button>
            </div>
        </aside>
    );
}

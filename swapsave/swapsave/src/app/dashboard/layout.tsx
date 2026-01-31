"use client";

import { Sidebar } from "@/components/layout/sidebar";
import { Bell, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { GlassCard } from "@/components/ui/glass-card";
import Image from "next/image";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-background text-foreground flex">
            <Sidebar />

            <div className="flex-1 lg:ml-64 flex flex-col">
                {/* Dashboard Header */}
                <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-background/50 backdrop-blur-md sticky top-0 z-30">
                    <h2 className="text-xl font-bold hidden md:block">Dashboard</h2>

                    <div className="flex items-center gap-6 ml-auto">
                        <div className="w-64 hidden md:block">
                            <div className="relative group">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                                <input
                                    className="w-full bg-surface border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-primary/50 text-white placeholder:text-white/20 transition-all"
                                    placeholder="Search coupons..."
                                />
                            </div>
                        </div>

                        <button className="relative w-10 h-10 rounded-full bg-surface border border-white/5 flex items-center justify-center hover:bg-surface-hover transition-colors">
                            <Bell className="w-5 h-5 text-white/60" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full animate-pulse" />
                        </button>

                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-black border border-white/10 overflow-hidden relative">
                            <Image src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" width={40} height={40} className="w-full h-full object-cover" />
                        </div>
                    </div>
                </header>

                <main className="flex-1 p-8 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}

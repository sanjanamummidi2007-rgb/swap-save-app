"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck, LayoutDashboard, Ticket, Users, FileText, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

const adminMenu = [
    { icon: LayoutDashboard, label: "Overview", href: "/admin" },
    { icon: Ticket, label: "Manage Coupons", href: "/admin/coupons" },
    { icon: Users, label: "Users", href: "/admin/users" },
    { icon: FileText, label: "Reports", href: "/admin/reports" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    return (
        <div className="min-h-screen bg-[#050505] text-foreground flex">
            {/* Admin Sidebar */}
            <aside className="w-64 border-r border-white/5 bg-black/50 hidden md:flex flex-col">
                <div className="p-6 border-b border-white/5 flex items-center gap-3">
                    <ShieldCheck className="w-6 h-6 text-primary" />
                    <span className="font-bold text-lg tracking-tight">Admin<span className="text-white/40">Panel</span></span>
                </div>

                <nav className="flex-1 p-4 space-y-1">
                    {adminMenu.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link key={item.href} href={item.href}>
                                <div className={cn(
                                    "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors font-medium text-sm",
                                    isActive ? "bg-white/10 text-white" : "text-white/40 hover:text-white hover:bg-white/5"
                                )}>
                                    <item.icon className={cn("w-4 h-4", isActive ? "text-primary" : "")} />
                                    {item.label}
                                </div>
                            </Link>
                        )
                    })}
                </nav>

                <div className="p-4 border-t border-white/5">
                    <Link href="/">
                        <button className="flex items-center gap-3 px-4 py-3 w-full text-white/40 hover:text-white text-sm font-medium">
                            <LogOut className="w-4 h-4" /> Exit Admin
                        </button>
                    </Link>
                </div>
            </aside>

            {/* Content */}
            <main className="flex-1 flex flex-col">
                <header className="h-16 border-b border-white/5 px-8 flex items-center justify-between bg-black/50">
                    <h2 className="font-bold text-sm text-white/50">Administrator View</h2>
                    <div className="flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-xs font-mono text-green-400">SYSTEM ONLINE</span>
                    </div>
                </header>
                <div className="p-8 overflow-y-auto flex-1">
                    {children}
                </div>
            </main>
        </div>
    );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Lock, User, ArrowLeft, CheckCircle } from "lucide-react";

export default function SignupPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [password, setPassword] = useState("");

    const getPasswordStrength = (pass: string) => {
        if (pass.length === 0) return 0;
        if (pass.length < 6) return 1;
        if (pass.length < 8) return 2;
        if (pass.match(/[A-Z]/) && pass.match(/[0-9]/)) return 3;
        return 2;
    };

    const strength = getPasswordStrength(password);

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate signup
        setTimeout(() => {
            setIsLoading(false);
            window.location.href = "/dashboard";
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] opacity-20" />
                <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-900/20 rounded-full blur-[120px] opacity-20" />
            </div>

            <div className="relative z-10 w-full max-w-md">
                <Link href="/" className="inline-flex items-center text-white/50 hover:text-white mb-8 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
                </Link>

                <GlassCard className="p-8 md:p-10">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold mb-2">Create Account</h1>
                        <p className="text-white/40 text-sm">Join the exclusive trading community</p>
                    </div>

                    <form onSubmit={handleSignup} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-wider text-white/50 font-semibold ml-1">Full Name</label>
                            <Input type="text" placeholder="John Doe" icon={<User className="w-4 h-4" />} required />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-wider text-white/50 font-semibold ml-1">Email Address</label>
                            <Input type="email" placeholder="name@example.com" icon={<Mail className="w-4 h-4" />} required />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-wider text-white/50 font-semibold ml-1">Password</label>
                            <Input
                                type="password"
                                placeholder="Create a password"
                                icon={<Lock className="w-4 h-4" />}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            {/* Password Strength Indicator */}
                            {password.length > 0 && (
                                <div className="flex gap-1 mt-2 px-1">
                                    {[1, 2, 3].map((s) => (
                                        <div
                                            key={s}
                                            className={`h-1 flex-1 rounded-full transition-colors duration-300 ${strength >= s ? (strength === 3 ? "bg-green-500" : "bg-primary") : "bg-white/10"}`}
                                        />
                                    ))}
                                </div>
                            )}
                            <p className="text-[10px] text-white/30 text-right pt-1">
                                {strength === 3 ? "Strong Password" : "Use 8+ chars & mix types"}
                            </p>
                        </div>

                        <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
                            Create Account
                        </Button>
                    </form>

                    <p className="mt-8 text-center text-sm text-white/40">
                        Already have an account?{" "}
                        <Link href="/login" className="text-primary hover:underline">
                            Log In
                        </Link>
                    </p>
                </GlassCard>
            </div>
        </div>
    );
}

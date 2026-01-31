"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import React from "react";

interface GlassCardProps extends HTMLMotionProps<"div"> {
    hoverEffect?: boolean;
    children?: React.ReactNode;
}

export function GlassCard({ className, children, hoverEffect = false, ...props }: GlassCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={hoverEffect ? { y: -5, boxShadow: "0 15px 40px rgba(0,0,0,0.4)" } : undefined}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className={cn(
                "glass-card rounded-2xl p-6 relative overflow-hidden",
                className
            )}
            {...props}
        >
            {/* Noise texture overlay for texture */}
            <div className="absolute inset-0 opacity-[0.03] bg-[url('/noise.png')] pointer-events-none mix-blend-overlay" />

            {/* Content */}
            <div className="relative z-10">{children}</div>
        </motion.div>
    );
}

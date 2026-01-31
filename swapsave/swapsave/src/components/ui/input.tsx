"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    icon?: React.ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, type, icon, ...props }, ref) => {
        const [isFocused, setIsFocused] = React.useState(false);

        return (
            <div className="relative group">
                <motion.div
                    animate={{
                        borderColor: isFocused ? "var(--color-primary)" : "rgba(255,255,255,0.1)",
                        boxShadow: isFocused ? "0 0 0 1px var(--color-primary-glow)" : "none",
                    }}
                    className="glass rounded-xl flex items-center overflow-hidden transition-colors"
                >
                    {icon && (
                        <div className={`pl-4 ${isFocused ? "text-primary" : "text-white/40"}`}>
                            {icon}
                        </div>
                    )}
                    <input
                        type={type}
                        className={cn(
                            "flex h-12 w-full bg-transparent px-4 py-2 text-sm text-foreground file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 placeholder:text-white/20",
                            className
                        )}
                        ref={ref}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        {...props}
                    />
                </motion.div>
            </div>
        );
    }
);
Input.displayName = "Input";

export { Input };

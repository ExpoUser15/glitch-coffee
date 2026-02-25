
"use client";

import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes } from "react";
import { motion } from "framer-motion";

interface GlitchButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
}

export function GlitchButton({ className, children, variant = "primary", ...props }: GlitchButtonProps) {
  const variants = {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(204,76,255,0.4)]",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-[0_0_20px_rgba(0,238,255,0.4)]",
    outline: "border-2 border-primary/50 bg-transparent text-primary hover:bg-primary/10",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "relative px-8 py-3 rounded-md font-bold transition-all duration-300 overflow-hidden group",
        variants[variant],
        className
      )}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
      <div className="absolute inset-0 opacity-0 group-active:opacity-100 transition-opacity bg-white/10 mix-blend-overlay" />
    </motion.button>
  );
}

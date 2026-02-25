
"use client";

import { cn } from "@/lib/utils";

interface GlitchTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}

export function GlitchText({ text, className, as: Component = "span" }: GlitchTextProps) {
  return (
    <Component
      data-text={text}
      className={cn(
        "animate-glitch relative inline-block font-headline",
        className
      )}
    >
      {text}
    </Component>
  );
}

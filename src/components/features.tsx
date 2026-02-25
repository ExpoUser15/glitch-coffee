
"use client";

import { GlassCard } from "./glass-card";
import { Cpu, Zap, FlaskConical, ArrowRight } from "lucide-react";
import { GlitchText } from "./glitch-text";

export function Features() {
  const features = [
    {
      title: "Cyber Beans",
      description: "Organic beans enhanced with molecular hydration protocols for maximum focus and neural clarity.",
      icon: Cpu,
      color: "text-secondary",
      glow: "group-hover:shadow-[0_0_30px_rgba(0,238,255,0.2)]",
    },
    {
      title: "Digital Roast",
      description: "Precision-roasted using algorithm-controlled plasma heat to unlock hidden flavor dimensions.",
      icon: Zap,
      color: "text-primary",
      glow: "group-hover:shadow-[0_0_30px_rgba(204,76,255,0.2)]",
    },
    {
      title: "Quantum Brewing",
      description: "State-of-the-art extraction at the sub-atomic level for the smoothest finish in known space.",
      icon: FlaskConical,
      color: "text-accent",
      glow: "group-hover:shadow-[0_0_30px_rgba(89,38,178,0.2)]",
    }
  ];

  return (
    <section id="lab" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            <GlitchText text="COFFEE" className="text-white" />
            <span className="text-primary mx-4">REWIRED</span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto">
            We don't just brew coffee. We engineer liquid intelligence for the next generation of pioneers.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <GlassCard key={f.title} delay={i * 0.15} className={f.glow}>
              <div className={`p-4 rounded-xl bg-white/5 inline-block mb-6 ${f.color} transition-transform group-hover:scale-110 duration-500`}>
                <f.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-white">{f.title}</h3>
              <p className="text-white/50 mb-6 leading-relaxed">
                {f.description}
              </p>
              <button className="flex items-center gap-2 text-sm font-bold text-white group-hover:text-primary transition-colors">
                LEARN MORE <ArrowRight className="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform" />
              </button>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

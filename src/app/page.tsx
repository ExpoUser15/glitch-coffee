
"use client";

import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Features } from "@/components/features";
import { motion, useScroll, useSpring } from "framer-motion";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="min-h-screen bg-background selection:bg-primary selection:text-white">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-primary z-[60] origin-left"
        style={{ scaleX }}
      />

      <Navbar />
      
      <Hero />
      
      <Features />

      {/* Call to Action Section */}
      <section className="py-24 container mx-auto px-6" id="contact">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass p-12 md:p-20 rounded-[3rem] text-center relative overflow-hidden"
        >
          {/* Decorative blur balls */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 blur-[100px] translate-y-1/2 -translate-x-1/2" />
          
          <h2 className="text-4xl md:text-6xl font-black mb-8 relative z-10">
            READY TO <span className="text-secondary italic">TRANSCEND?</span>
          </h2>
          <p className="text-white/60 mb-10 max-w-2xl mx-auto text-lg relative z-10">
            Join the lab today and be the first to taste the quantum batch. 
            No subscription required, just an appetite for the future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center relative z-10">
            <input 
              type="email" 
              placeholder="Enter your transmission ID (Email)" 
              className="px-8 py-4 bg-white/5 border border-white/10 rounded-full w-full max-w-sm text-white focus:outline-none focus:border-secondary transition-colors"
            />
            <button className="px-10 py-4 bg-secondary text-secondary-foreground font-black rounded-full hover:shadow-[0_0_20px_rgba(0,238,255,0.4)] transition-all">
              INITIALIZE
            </button>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tighter text-white">GLITCH<span className="text-primary">COFFEE</span></span>
          </div>
          <div className="flex gap-8 text-sm text-white/40">
            <a href="#" className="hover:text-white transition-colors">TERMINAL</a>
            <a href="#" className="hover:text-white transition-colors">PRIVACY.LOG</a>
            <a href="#" className="hover:text-white transition-colors">OS_STATUS</a>
          </div>
          <p className="text-xs text-white/20">
            © 2077 GLITCH COFFEE INC. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>
    </main>
  );
}

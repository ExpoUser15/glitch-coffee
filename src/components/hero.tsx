
"use client";

import { useRef, useEffect, useCallback, memo } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { GlitchText } from "./glitch-text";
import { GlitchButton } from "./glitch-button";
import { ChevronRight } from "lucide-react";
import dynamic from 'next/dynamic';

// Dynamically import Spline to avoid SSR issues
const Spline = dynamic(() => import('@splinetool/react-spline'), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-muted/20 animate-pulse rounded-3xl" />
});

// Stable sub-component to host the 3D scene
const SplineViewer = memo(({ onLoad }: { onLoad: (spline: any) => void }) => {
  return (
    <Spline 
      scene="https://prod.spline.design/9w9JWbcZ8FhkeqX9/scene.splinecode" 
      onLoad={onLoad}
      className="cursor-grab active:cursor-grabbing"
    />
  );
});
SplineViewer.displayName = "SplineViewer";

export function Hero() {
  const splineRef = useRef<any>(null);
  const { scrollYProgress } = useScroll();

  // Mapping scroll to rotation and glitch intensity
  const rotationY = useTransform(scrollYProgress, [0, 1], [0, Math.PI * 4]);
  const glitchIntensity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 50, 100]);
  const cameraZ = useTransform(scrollYProgress, [0, 1], [800, 400]);

  // Stable onLoad handler
  const handleOnLoad = useCallback((spline: any) => {
    splineRef.current = spline;
    console.log("Spline loaded successfully");
  }, []);

  // Update Spline instance on scroll using Motion Value Event
  useMotionValueEvent(scrollYProgress, "change", () => {
    if (!splineRef.current) return;

    try {
      // 1. Rotate the coffee cup
      const coffeeCup = splineRef.current.findObjectByName('CoffeeCup') || 
                       splineRef.current.findObjectById('89938d61-3a6d-4952-8c76-2495b5974020');
      if (coffeeCup) {
        coffeeCup.rotation.y = rotationY.get();
      }

      // 2. Animate Camera
      const camera = splineRef.current.findObjectByName('Main Camera');
      if (camera) {
        camera.position.z = cameraZ.get();
      }

      // 3. Update Glitch Variable (if defined in Spline scene)
      splineRef.current.setVariable('GlitchIntensity', glitchIntensity.get());

    } catch (e) {
      // Silently fail if objects aren't found yet
    }
  });

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 border border-accent/30 text-secondary text-xs font-bold mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
            </span>
            SYSTEM ONLINE: v2.4.0
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black leading-none mb-6">
            <GlitchText text="BREWING" className="block text-white" />
            <GlitchText text="THE FUTURE" className="block text-primary" />
          </h1>
          
          <p className="text-lg md:text-xl text-white/60 mb-8 max-w-lg leading-relaxed">
            Experience the singularity in every cup. We merge cutting-edge tech with quantum-roasted beans for a caffeinated evolution.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <GlitchButton variant="primary" className="flex items-center gap-2">
              ENTER THE LAB <ChevronRight className="w-4 h-4" />
            </GlitchButton>
            <GlitchButton variant="outline">VIEW MENU</GlitchButton>
          </div>
        </motion.div>

        {/* Right Content: Spline 3D Runtime */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative h-[500px] md:h-[700px] w-full"
        >
          <div className="absolute inset-0 rounded-3xl overflow-hidden glass border-white/5 shadow-inner">
            <SplineViewer onLoad={handleOnLoad} />
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-secondary/10 blur-[80px] rounded-full" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/10 blur-[80px] rounded-full" />
        </motion.div>
      </div>

      {/* Background Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>
    </section>
  );
}

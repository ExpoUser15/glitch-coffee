
"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { GlitchText } from "./glitch-text";
import { GlitchButton } from "./glitch-button";
import { ChevronRight, Loader2 } from "lucide-react";
import { Application } from '@splinetool/runtime';

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const splineAppRef = useRef<Application | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { scrollYProgress } = useScroll();

  // Mapping scroll progress to transformations
  // Note: These object names (CoffeeCup, Main Camera) might need adjustment 
  // depending on the internal naming of the new particle scene.
  const rotationY = useTransform(scrollYProgress, [0, 1], [0, Math.PI * 2]);
  const glitchIntensity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 50, 100]);
  const cameraZ = useTransform(scrollYProgress, [0, 1], [1000, 500]);

  useEffect(() => {
    let isCancelled = false;
    const canvas = canvasRef.current;
    
    if (!canvas) return;

    const app = new Application(canvas);
    
    async function loadScene() {
      try {
        // Updated Spline URL as requested
        await app.load('https://prod.spline.design/Osu3ANHw5bPXFabmCpCdqWsg/scene.splinecode');
        
        if (!isCancelled) {
          splineAppRef.current = app;
          setIsLoading(false);
        }
      } catch (err) {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    loadScene();

    return () => {
      isCancelled = true;
      splineAppRef.current = null;
    };
  }, []);

  // Update Spline instance on scroll
  useMotionValueEvent(scrollYProgress, "change", () => {
    const app = splineAppRef.current;
    if (!app) return;

    try {
      // Attempt to find objects to animate. If they don't exist in the new scene, 
      // these will fail silently due to the try-catch and null checks.
      const targetObject = app.findObjectByName('CoffeeCup') || 
                          app.findObjectByName('ParticleGroup') ||
                          app.findObjectById('89938d61-3a6d-4952-8c76-2495b5974020');
      
      if (targetObject) {
        targetObject.rotation.y = rotationY.get();
      }

      const camera = app.findObjectByName('Main Camera');
      if (camera) {
        camera.position.z = cameraZ.get();
      }

      // Driving custom variables if defined in the scene
      app.setVariable('GlitchIntensity', glitchIntensity.get());

    } catch (e) {
      // Elements might not be ready or named differently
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

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative h-[500px] md:h-[700px] w-full"
        >
          <div className="absolute inset-0 rounded-3xl overflow-hidden glass border-white/5 shadow-inner flex items-center justify-center">
            {isLoading && (
              <div className="flex flex-col items-center gap-4 text-white/40">
                <Loader2 className="w-10 h-10 animate-spin" />
                <span className="text-xs font-mono uppercase tracking-widest">Initialising Core...</span>
              </div>
            )}
            <canvas 
              ref={canvasRef} 
              className={`w-full h-full cursor-grab active:cursor-grabbing transition-opacity duration-1000 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
            />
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

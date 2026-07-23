"use client";

import Navbar from "@/components/Navbar";
import { useRef, useEffect, useState } from "react";
import { useScroll, useMotionValueEvent, motion, useTransform } from "framer-motion";
import { BRAND } from "@/config/brand";

const FRAME_COUNT = 300;

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const currentFrameIndexRef = useRef(0);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);
  
  useEffect(() => {
    const frames: HTMLImageElement[] = [];
    let loadedCount = 0;
    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      const frameNum = i.toString().padStart(3, "0");
      img.src = `/sequence/ezgif-frame-${frameNum}.jpg`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) setLoaded(true);
      };
      frames.push(img);
    }
    setImages(frames);
  }, []);
  
  const drawFrame = (frameIndex: number) => {
    if (!canvasRef.current || images.length === 0) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const img = images[frameIndex];
      if (!img) return;
      
      const canvasRatio = canvas.width / canvas.height;
      const imgRatio = img.width / img.height;
      let drawWidth = canvas.width;
      let drawHeight = canvas.height;
      let offsetX = 0;
      let offsetY = 0;
      
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      // object-contain logic (seamlessly blends into background)
      if (imgRatio > canvasRatio) {
        drawWidth = canvas.width;
        drawHeight = canvas.width / imgRatio;
        offsetY = (canvas.height - drawHeight) / 2;
      } else {
        drawHeight = canvas.height;
        drawWidth = canvas.height * imgRatio;
        offsetX = (canvas.width - drawWidth) / 2;
      }
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    }
  };

  const handleResize = () => {
    if (canvasRef.current) {
      const dpr = window.devicePixelRatio || 1;
      canvasRef.current.width = window.innerWidth * dpr;
      canvasRef.current.height = window.innerHeight * dpr;
      if (loaded) drawFrame(currentFrameIndexRef.current);
    }
  };

  useEffect(() => {
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!loaded) return;
    const frameIndex = Math.min(
      images.length - 1,
      Math.floor(latest * images.length)
    );
    currentFrameIndexRef.current = frameIndex;
    drawFrame(frameIndex);
  });

  // Animations for sections - adjusted timings to allow smooth transitions
  const heroOpacity = useTransform(scrollYProgress, [0, 0.05, 0.1], [1, 1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.1], [0, -100]);
  const heroPointer = useTransform(scrollYProgress, (v) => v > 0.1 ? "none" : "auto");

  const archOpacity = useTransform(scrollYProgress, [0.15, 0.2, 0.3, 0.35], [0, 1, 1, 0]);
  const archY = useTransform(scrollYProgress, [0.15, 0.2, 0.3, 0.35], [100, 0, 0, -100]);
  const archPointer = useTransform(scrollYProgress, (v) => v >= 0.15 && v <= 0.35 ? "auto" : "none");

  const telemetryOpacity = useTransform(scrollYProgress, [0.4, 0.45, 0.55, 0.6], [0, 1, 1, 0]);
  const telemetryY = useTransform(scrollYProgress, [0.4, 0.45, 0.55, 0.6], [100, 0, 0, -100]);
  const telemetryPointer = useTransform(scrollYProgress, (v) => v >= 0.4 && v <= 0.6 ? "auto" : "none");

  const aiOpacity = useTransform(scrollYProgress, [0.65, 0.7, 0.8, 0.85], [0, 1, 1, 0]);
  const aiY = useTransform(scrollYProgress, [0.65, 0.7, 0.8, 0.85], [100, 0, 0, -100]);
  const aiPointer = useTransform(scrollYProgress, (v) => v >= 0.65 && v <= 0.85 ? "auto" : "none");

  const ctaOpacity = useTransform(scrollYProgress, [0.9, 0.95, 1], [0, 1, 1]);
  const ctaY = useTransform(scrollYProgress, [0.9, 0.95], [100, 0]);
  const ctaPointer = useTransform(scrollYProgress, (v) => v >= 0.9 ? "auto" : "none");

  return (
    <>
      <Navbar />
      <main className="bg-background">
        <div ref={containerRef} className="relative h-[800vh]">
          
          <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-black">
            
            {!loaded && (
              <div className="absolute inset-0 flex items-center justify-center z-50 bg-black text-muted">
                <div className="flex flex-col items-center space-y-4">
                  <span className="w-8 h-8 rounded-full border-2 border-cyan border-t-transparent animate-spin" />
                  <span className="text-sm uppercase tracking-widest animate-pulse">Initializing {BRAND.PRODUCT}...</span>
                </div>
              </div>
            )}

            <canvas 
              ref={canvasRef}
              className="absolute inset-0 w-full h-full"
              style={{ objectFit: "cover" }}
            />
            
            {/* Overlay Container for Text */}
            <div className="absolute inset-0 w-full h-full pointer-events-none z-10">
              
              {/* 1. HERO - Pushed to the very top */}
              <motion.div 
                style={{ opacity: heroOpacity, y: heroY, pointerEvents: heroPointer as any }}
                className="absolute inset-x-0 top-0 flex flex-col items-center justify-start text-center pt-24 md:pt-32"
              >
                <div className="max-w-4xl px-6">
                  <h1 className="text-5xl md:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60 mb-6 drop-shadow-2xl">
                    {BRAND.PRODUCT}
                  </h1>
                  <p className="text-xl md:text-2xl font-medium text-cyan mb-6 drop-shadow-lg tracking-wide">
                    Energy intelligence, calibrated.
                  </p>
                  <p className="text-base md:text-lg text-white/80 drop-shadow-lg">
                    Flagship revenue-grade metering engineered for extreme accuracy, real-time load analytics, and resilient architecture.
                  </p>
                </div>
              </motion.div>

              {/* 2. ARCHITECTURE / PRECISION - Pushed far left */}
              <motion.div 
                style={{ opacity: archOpacity, y: archY, pointerEvents: archPointer as any }}
                className="absolute inset-y-0 left-0 flex items-center justify-start pl-6 md:pl-16 lg:pl-24"
              >
                <div className="max-w-md p-8 rounded-3xl bg-black/40 backdrop-blur-xl border border-white/10 shadow-2xl">
                  <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">Grid-grade precision down to the milliwatt.</h3>
                  <p className="text-white/80 leading-relaxed text-lg">
                    Featuring solid-state shunt sensors and certified 0.1% accuracy. The {BRAND.PRODUCT} ensures unprecedented visibility into every electron flowing through your infrastructure.
                  </p>
                </div>
              </motion.div>

              {/* 3. TELEMETRY & CONNECTIVITY - Pushed far right */}
              <motion.div 
                style={{ opacity: telemetryOpacity, y: telemetryY, pointerEvents: telemetryPointer as any }}
                className="absolute inset-y-0 right-0 flex items-center justify-end pr-6 md:pr-16 lg:pr-24"
              >
                <div className="max-w-md p-8 rounded-3xl bg-black/40 backdrop-blur-xl border border-white/10 shadow-2xl text-right">
                  <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">Real-time grid telemetry, redefined.</h3>
                  <p className="text-white/80 leading-relaxed text-lg">
                    Experience sub-second sampling and multi-mesh connectivity. With integrated optical ports and dual cellular IoT modules, {BRAND.PRODUCT} never misses a beat.
                  </p>
                </div>
              </motion.div>

              {/* 4. EDGE AI ANALYTICS - Pushed far left again, avoiding center */}
              <motion.div 
                style={{ opacity: aiOpacity, y: aiY, pointerEvents: aiPointer as any }}
                className="absolute inset-y-0 left-0 flex items-center justify-start pl-6 md:pl-16 lg:pl-24"
              >
                <div className="max-w-md p-8 rounded-3xl bg-black/40 backdrop-blur-xl border border-cyan/20 shadow-[0_0_50px_rgba(0,229,255,0.1)] text-left relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  <div className="inline-flex items-center space-x-3 px-4 py-1.5 rounded-full bg-cyan/20 border border-cyan/30 text-cyan text-xs font-bold uppercase tracking-widest mb-6">
                    <span className="w-2 h-2 rounded-full bg-cyan animate-pulse shadow-[0_0_10px_rgba(0,229,255,1)]" />
                    <span>Neural Processor Active</span>
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">Predictive load profiling on chip.</h3>
                  <p className="text-white/80 leading-relaxed text-lg relative z-10">
                    Edge categorization of harmonics, surges, and load signatures. Detect anomalies before they cascade, powered by continuous on-device machine learning.
                  </p>
                </div>
              </motion.div>

              {/* 5. REASSEMBLY & CTA - Pushed to the very bottom */}
              <motion.div 
                style={{ opacity: ctaOpacity, y: ctaY, pointerEvents: ctaPointer as any }}
                className="absolute inset-x-0 bottom-0 flex flex-col items-center justify-end pb-24 md:pb-32"
              >
                <div className="max-w-4xl px-6 flex flex-col items-center">
                  <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-10 drop-shadow-2xl text-center">
                    Power the future of energy.
                  </h2>
                  <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
                    <button className="px-10 py-5 rounded-full bg-white text-black font-semibold tracking-wide hover:bg-gray-200 transition-all shadow-[0_0_40px_rgba(255,255,255,0.4)] hover:shadow-[0_0_60px_rgba(255,255,255,0.6)] transform hover:-translate-y-1">
                      Deploy {BRAND.PRODUCT}
                    </button>
                    <button className="px-10 py-5 rounded-full border border-white/20 text-white font-medium hover:bg-white/10 transition-colors backdrop-blur-md bg-black/30">
                      Download Whitepaper
                    </button>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </main>
    </>
  );
}

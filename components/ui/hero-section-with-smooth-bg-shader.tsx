"use client";

import { MeshGradient } from "@paper-design/shaders-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";

interface HeroSectionProps {
  title?: string;
  highlightText?: string;
  description?: string;
  primaryButtonText?: string;
  primaryButtonHref?: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
  locationText?: string;
  colors?: string[];
  distortion?: number;
  swirl?: number;
  speed?: number;
  offsetX?: number;
  className?: string;
  veilOpacity?: string;
}

export function HeroSection({
  title = "Digital Marketing &",
  highlightText = "Website Specialist",
  description = "3+ years of international experience across Melbourne and Jakarta. Monash University graduate — turning data-driven strategy into real-world results.",
  primaryButtonText = "View My Work",
  primaryButtonHref = "#experience",
  secondaryButtonText = "Get In Touch",
  secondaryButtonHref = "#contact",
  locationText = "Jakarta, Indonesia · Melbourne, Australia",
  colors = ["#ffffff", "#dbeafe", "#1e40af", "#eff6ff", "#1d4ed8", "#bfdbfe"],
  distortion = 0.85,
  swirl = 0.55,
  speed = 0.28,
  offsetX = 0.06,
  className = "",
  veilOpacity = "bg-white/10",
}: HeroSectionProps) {
  const [dimensions, setDimensions] = useState({ width: 1920, height: 1080 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const update = () =>
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <section
      id="hero"
      className={`relative w-full min-h-screen overflow-hidden flex items-center justify-center ${className}`}
    >
      {/* ── Shader Background ── */}
      <div className="fixed inset-0 w-screen h-screen -z-10">
        {mounted && (
          <>
            <MeshGradient
              width={dimensions.width}
              height={dimensions.height}
              colors={colors}
              distortion={distortion}
              swirl={swirl}
              grainMixer={0}
              grainOverlay={0}
              speed={speed}
              offsetX={offsetX}
            />
            <div className={`absolute inset-0 pointer-events-none ${veilOpacity}`} />
          </>
        )}
      </div>

      {/* ── Hero Content ── */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pt-28 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex flex-col items-center text-center gap-6"
        >
          {/* Location pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-white/80 text-slate-700 text-sm font-semibold font-body shadow-sm"
          >
            <MapPin size={13} className="text-blue-500" />
            {locationText}
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.85 }}
            className="font-heading font-bold text-slate-900 text-balance text-6xl sm:text-7xl md:text-8xl xl:text-[96px] leading-[0.95] tracking-tight"
          >
            Winston<br />Haryono
          </motion.h1>

          {/* Role subtitle — intentionally smaller */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.75 }}
            className="flex items-center gap-3"
          >
            <div className="h-px w-8 bg-blue-500/60" />
            <p
              className="text-lg md:text-xl font-body font-semibold tracking-wide"
              style={{
                background: "linear-gradient(135deg, #1E40AF 0%, #6366f1 50%, #0EA5E9 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {title} {highlightText}
            </p>
            <div className="h-px w-8 bg-blue-500/60" />
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38, duration: 0.8 }}
            className="text-slate-600 text-lg md:text-xl font-body leading-relaxed max-w-2xl"
          >
            {description}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="flex flex-col sm:flex-row items-center gap-4 mt-2"
          >
            <a
              href={primaryButtonHref}
              className="inline-flex items-center gap-2 px-8 py-4 bg-slate-900 text-white font-semibold font-body text-base rounded-full hover:bg-blue-600 transition-colors duration-300 cursor-pointer shadow-lg shadow-slate-900/20 group"
            >
              {primaryButtonText}
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <a
              href={secondaryButtonHref}
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/70 backdrop-blur-sm border-2 border-white text-slate-800 font-semibold font-body text-base rounded-full hover:bg-white hover:border-blue-300 hover:text-blue-700 transition-all duration-300 cursor-pointer shadow-sm"
            >
              {secondaryButtonText}
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

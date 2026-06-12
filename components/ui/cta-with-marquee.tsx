"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import { ReactNode, useState } from "react";
import { ArrowRight, MapPin } from "lucide-react";

interface MarqueeProps {
  children: ReactNode;
  pauseOnHover?: boolean;
  reverse?: boolean;
  className?: string;
  speed?: number;
}

function Marquee({
  children,
  pauseOnHover = false,
  reverse = false,
  className,
  speed = 40,
}: MarqueeProps) {
  return (
    <div
      className={cn(
        "group flex overflow-hidden [--gap:1rem] [gap:var(--gap)]",
        className
      )}
      style={{ "--duration": `${speed}s` } as React.CSSProperties}
    >
      <div
        className={cn(
          "flex min-w-full shrink-0 items-center justify-around gap-[var(--gap)] animate-marquee",
          reverse && "[animation-direction:reverse]",
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
      >
        {children}
      </div>
      <div
        className={cn(
          "flex min-w-full shrink-0 items-center justify-around gap-[var(--gap)] animate-marquee",
          reverse && "[animation-direction:reverse]",
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
        aria-hidden="true"
      >
        {children}
      </div>
    </div>
  );
}

// Marketing & digital design imagery
const images = [
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1533750516457-a7f992034fec?w=400&h=400&fit=crop",
];

const images2 = [
  "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=400&h=400&fit=crop",
];

function ScrambleButton({ href, label }: { href: string; label: string }) {
  const [displayText, setDisplayText] = useState(label);
  const [isScrambling, setIsScrambling] = useState(false);
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

  const scramble = () => {
    if (isScrambling) return;
    setIsScrambling(true);
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(
        label
          .split("")
          .map((letter, index) => {
            if (letter === " ") return " ";
            if (index < iteration) return label[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );
      if (iteration >= label.length) {
        clearInterval(interval);
        setDisplayText(label);
        setIsScrambling(false);
      }
      iteration += 1 / 3;
    }, 30);
  };

  return (
    <a
      href={href}
      onMouseEnter={scramble}
      className="inline-flex items-center gap-2 px-8 py-3.5 bg-slate-900 text-white rounded-full font-semibold font-body text-base hover:bg-blue-600 transition-colors duration-300 cursor-pointer group"
    >
      {displayText}
      <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  );
}

export function HeroWithMarquee() {
  return (
    <div className="min-h-screen bg-transparent text-slate-900 flex items-center overflow-hidden relative pt-20" id="hero">

      <div className="container mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* ── Left Content ── */}
          <div className="space-y-8 relative z-10">
            {/* Location badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold font-body border border-blue-100">
              <MapPin size={13} />
              Jakarta, Indonesia · Melbourne, Australia
            </div>

            <div className="space-y-2">
              <p className="text-slate-400 text-sm font-body tracking-[0.2em] uppercase">Available for work</p>
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold leading-[1] tracking-tight text-slate-900">
                Winston<br />
                <span className="blue-gradient-text">Kresna</span><br />
                Haryono
              </h1>
            </div>

            <p className="text-slate-500 text-lg font-body leading-relaxed max-w-md">
              Digital Marketing &amp; Website Specialist with 3+ years of international
              experience. Monash University graduate — turning strategy into results.
            </p>

            {/* Stats */}
            <div className="flex items-center gap-8 pt-2">
              {[
                { value: '3+', label: 'Years Exp.' },
                { value: '8',  label: 'Team Led' },
                { value: '2',  label: 'Countries' },
              ].map(s => (
                <div key={s.label} className="flex flex-col">
                  <span className="font-heading text-3xl font-bold text-slate-900">{s.value}</span>
                  <span className="text-slate-400 text-xs font-body tracking-wide">{s.label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <ScrambleButton href="#experience" label="View My Work" />
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border-2 border-slate-200 text-slate-700 rounded-full font-semibold font-body text-base hover:border-blue-400 hover:text-blue-600 transition-all duration-300 cursor-pointer"
              >
                Get In Touch
              </a>
            </div>
          </div>

          {/* ── Right Marquee Grid ── */}
          <div className="space-y-4 overflow-hidden">
            <Marquee speed={28} reverse pauseOnHover className="[--gap:1rem]">
              {images.map((src, idx) => (
                <div
                  key={idx}
                  className="relative w-48 h-48 rounded-2xl overflow-hidden flex-shrink-0 shadow-md"
                >
                  <Image
                    src={src}
                    alt={`Marketing work ${idx + 1}`}
                    fill
                    className="object-cover"
                    sizes="192px"
                  />
                </div>
              ))}
            </Marquee>
            <Marquee speed={28} pauseOnHover className="[--gap:1rem]">
              {images2.map((src, idx) => (
                <div
                  key={idx}
                  className="relative w-48 h-48 rounded-2xl overflow-hidden flex-shrink-0 shadow-md"
                >
                  <Image
                    src={src}
                    alt={`Portfolio work ${idx + 1}`}
                    fill
                    className="object-cover"
                    sizes="192px"
                  />
                </div>
              ))}
            </Marquee>
          </div>

        </div>
      </div>
    </div>
  );
}

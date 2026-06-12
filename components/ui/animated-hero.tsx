"use client";

import { useEffect, useMemo, useReducer } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

function Hero() {
  const shouldReduce = useReducedMotion();
  const titles = useMemo(
    () => ["fast", "thoughtful", "open", "human", "lasting"],
    []
  );
  const [titleNumber, advance] = useReducer(
    (n: number) => (n + 1) % titles.length,
    0
  );

  useEffect(() => {
    if (shouldReduce) return;
    const id = setInterval(advance, 2000);
    return () => clearInterval(id);
  }, [shouldReduce]);

  return (
    <section id="home" className="w-full min-h-dvh flex flex-col justify-center">
      <div className="container mx-auto">
        <div className="flex flex-col items-center gap-8 py-24 lg:py-36 text-center">

          <div className="flex flex-col gap-3">
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl max-w-3xl tracking-tighter font-heading font-bold leading-[1.05]">
              <span className="text-spektr-cyan-50">I build things</span>
              <br />
              <span className="text-spektr-cyan-50">for the</span>
              {" "}
              <span className="relative inline-flex overflow-hidden align-bottom">
                <span aria-hidden className="invisible">thoughtful</span>
                {titles.map((title, index) =>
                  shouldReduce ? (
                    index === 0 ? (
                      <span key={title} className="absolute inset-0 flex items-center justify-center font-bold text-foreground">
                        {title}
                      </span>
                    ) : null
                  ) : (
                    <motion.span
                      key={title}
                      className="absolute inset-0 flex items-center justify-center font-bold text-foreground"
                      initial={{ opacity: 0, y: 60 }}
                      transition={{ type: "spring", stiffness: 50, damping: 14 }}
                      animate={
                        titleNumber === index
                          ? { y: 0, opacity: 1 }
                          : { y: titleNumber > index ? -60 : 60, opacity: 0 }
                      }
                    >
                      {title}
                    </motion.span>
                  )
                )}
              </span>
              {" "}
              <span className="text-spektr-cyan-50">web.</span>
            </h1>

            <p className="text-base md:text-lg text-muted-foreground max-w-md mx-auto leading-relaxed font-body">
              Hi, I&apos;m Haryo — a developer based in Indonesia.
              Full-stack, focused on craft.
            </p>
          </div>

          <div className="flex flex-row items-center gap-3 mt-2">
            <Button size="lg" asChild>
              <a href="#projects" className="gap-2">
                See my work <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
            <Button size="lg" variant="ghost" asChild>
              <a href="#contact">Get in touch</a>
            </Button>
          </div>

          <a
            href="#about"
            aria-label="Scroll down"
            className="mt-8 text-muted-foreground hover:text-foreground transition-colors duration-200"
          >
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </a>

        </div>
      </div>
    </section>
  );
}

export { Hero };

"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import Badge from "@/components/Badge";
import Reveal from "@/components/Reveal";
import { content } from "@/data/content";

export default function Hero() {
  const areaRef = useRef(null);
  const { hero } = content;

  return (
    <section
      id="home"
      ref={areaRef}
      className="flex min-h-screen flex-col items-center justify-center gap-6 overflow-hidden px-4 text-center"
    >
      <Reveal>
        <div className="relative z-10 flex flex-wrap justify-center gap-3">
          {hero.roles.map((role) => (
            <motion.div
              key={role}
              drag
              dragConstraints={areaRef}
              whileDrag={{ scale: 1.1 }}
              className="cursor-grab touch-none select-none"
            >
              <Badge text={role} />
            </motion.div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.15}>
        <h1 className="text-6xl font-bold tracking-tighter md:text-9xl">
          {hero.name}
        </h1>
      </Reveal>
      
      <Reveal delay={0.3}>
        <p className="max-w-md text-muted">{hero.tagline}</p>
      </Reveal>
    </section>
  );
}
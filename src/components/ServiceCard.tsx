"use client";

import { motion } from "motion/react";
import Reveal from "./Reveal";

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  delay?: number;
}

export default function ServiceCard({ icon, title, description, delay = 0 }: ServiceCardProps) {
  return (
    <Reveal delay={delay}>
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="group bg-white border border-ocean/10 rounded-2xl p-7 h-full hover:border-sunset hover:shadow-[0_18px_40px_-15px_rgba(12,59,83,0.25)] transition-all duration-300"
      >
        <div className="w-14 h-14 rounded-xl bg-ocean/5 flex items-center justify-center text-3xl mb-5 group-hover:bg-sunset/15 transition-colors duration-300">
          {icon}
        </div>
        <h3 className="font-heading text-lg font-semibold text-ocean mb-2">{title}</h3>
        <p className="text-ink/60 text-sm leading-relaxed">{description}</p>
      </motion.div>
    </Reveal>
  );
}

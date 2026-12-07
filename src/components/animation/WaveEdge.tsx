"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useWaveClock, wavePath } from "./motionUtils";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type WaveEdgeProps = {
  side?: "top" | "bottom";
  inside?: boolean;
  color?: string;
  className?: string;
};

const WaveEdge = ({ side = "bottom", inside = false, color, className }: WaveEdgeProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const values = useWaveClock();
  const shape = inside ? (side === "top" ? "bottom" : "top") : side;
  const d = useTransform(values, (v) => wavePath(v, shape));
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.1"] });
  const stretch = useSpring(useTransform(scrollYProgress, [0, 1], [1, 1.5]), { stiffness: 120, damping: 30 });

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      style={{ scaleY: reduce ? 1 : stretch, originY: shape === "bottom" ? 0 : 1, color }}
      className={cn(
        "pointer-events-none absolute inset-x-0 z-10 h-[var(--wave-h,clamp(5rem,16vw,18.75rem))]",
        inside ? (side === "top" ? "-top-px" : "-bottom-px") : side === "top" ? "bottom-[calc(100%-1px)]" : "top-[calc(100%-1px)]",
        className
      )}
    >
      <svg viewBox="0 0 1536 300" preserveAspectRatio="none" className="block size-full">
        <motion.path d={d} fill="currentColor" />
      </svg>
    </motion.div>
  );
};

export default WaveEdge;

"use client";

import { useState, type PointerEvent, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

type NudgeOnLeaveProps = {
  rotate?: number;
  wobble?: boolean;
  className?: string;
  children?: ReactNode;
};

const spring = { type: "spring" as const, stiffness: 260, damping: 14, mass: 0.8 };

const NudgeOnLeave = ({ rotate: base = 0, className, children }: NudgeOnLeaveProps) => {
  const reduce = useReducedMotion();
  const [hover, setHover] = useState(false);
  const extra = base < 0 ? -3 : 3;

  const onEnter = (event: PointerEvent) => {
    if (reduce || event.pointerType !== "mouse") return;
    setHover(true);
  };

  return (
    <motion.div
      initial={false}
      animate={hover ? { rotate: base + extra, y: -4 } : { rotate: base, y: 0 }}
      transition={spring}
      onPointerEnter={onEnter}
      onPointerLeave={() => setHover(false)}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default NudgeOnLeave;

"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import PopWords from "@/components/animation/PopWords";
import { backOut } from "@/components/animation/motionUtils";
import NudgeOnLeave from "@/components/animation/NudgeOnLeave";
import { useImageReady } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Service = {
  title: string;
  description?: string;
  tags?: string[];
  href?: string;
  linkText?: string;
};

type ServicesCanvasBoardProps = {
  note?: string;
  title?: string;
  description?: string;
  items?: Service[];
  linkText?: string;
  ariaLabel?: string;
  className?: string;
};

const TILTS = [-2.5, 2, -1.5, 2.5, -2, 1.5];

const ServiceStickerCard = ({ item, index, linkText }: { item: Service; index: number; linkText: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const ready = useImageReady(ref, inView);
  const tilt = TILTS[index % TILTS.length];

  return (
    <motion.div
      ref={ref}
      initial={reduce ? false : { opacity: 0, scale: 0.8, y: 40, rotate: tilt * 3 }}
      animate={inView && ready ? { opacity: 1, scale: 1, y: 0, rotate: 0 } : undefined}
      transition={{ duration: 0.55, ease: backOut(2.2), delay: (index % 3) * 0.1 }}
    >
      <NudgeOnLeave rotate={tilt} className="h-full">
        <div className="kit-card flex h-full flex-col justify-between p-[clamp(1.5rem,3vw,2.5rem)]">
          <div>
            <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[0.95] uppercase text-foreground">
              {item.title}
            </h3>

            {item.description && (
              <p className="mt-[0.6em] font-[family-name:var(--font-body)] text-[length:var(--text-body)] leading-[1.3] text-muted-foreground font-medium">
                {item.description}
              </p>
            )}

            {item.tags && item.tags.length > 0 && (
              <div className="mt-[1.2em] flex flex-wrap gap-[0.4em]">
                {item.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="-rotate-1 inline-block rounded-full bg-secondary/20 px-[0.7em] py-[0.2em] font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase text-secondary-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {item.href && (
            <div className="mt-[1.5em] pt-[1em] border-t border-border/50">
              <a href={item.href} className="btn-link">
                <span>{item.linkText || linkText}</span>
                <span>→</span>
              </a>
            </div>
          )}
        </div>
      </NudgeOnLeave>
    </motion.div>
  );
};

const ServicesCanvasBoard = ({
  note = "Nurturing Young Minds ✨",
  title = "Care & Learning",
  description = "A joyful blend of emotional growth, creative discovery, and foundational early learning.",
  items = [
    {
      title: "Social Bonds",
      description: "Nurturing gentle bonds, empathy, and friendship among children.",
      tags: ["Friendship", "Empathy", "Group Play", "Sharing"],
      href: "#contact",
      linkText: "Learn more",
    },
    {
      title: "Early Learning",
      description: "Building math and reading foundations through engaging discovery.",
      tags: ["Letters & Numbers", "Discovery", "Storytelling", "Puzzles"],
      href: "#contact",
      linkText: "Learn more",
    },
  ],
  linkText = "Learn more",
  ariaLabel,
  className,
}: ServicesCanvasBoardProps) => {
  return (
    <section
      aria-label={ariaLabel || title || "Care & Learning"}
      className={cn("relative isolate overflow-x-clip py-[var(--section-space)] text-foreground bg-background", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center">
        {note && (
          <PopWords
            text={note}
            tag="p"
            className="relative z-10 mb-[0.5em] w-fit max-w-full -rotate-[4deg] font-[family-name:var(--font-display,var(--font-heading))] text-[length:var(--text-h3)] leading-[0.9] uppercase text-accent [-webkit-text-stroke:calc(var(--title-stroke,0.067em)*3)_var(--title-stroke-color,transparent)] [paint-order:stroke_fill]"
          />
        )}
        {title && (
          <PopWords
            text={title}
            tag="h2"
            size="var(--text-h1)"
            className="w-full text-balance text-center font-[family-name:var(--font-heading)] font-[var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] uppercase text-primary [-webkit-text-stroke:var(--title-stroke,0em)_var(--title-stroke-color,transparent)] [paint-order:stroke_fill] [overflow-wrap:break-word]"
          />
        )}
        {description && (
          <p className="mt-4 max-w-2xl text-center font-[family-name:var(--font-body)] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground font-medium">
            {description}
          </p>
        )}

        <div className="mt-[calc(var(--section-space)*0.6)] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-[var(--gap)] w-full">
          {items.map((item, index) => (
            <ServiceStickerCard key={index} item={item} index={index} linkText={linkText} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesCanvasBoard;

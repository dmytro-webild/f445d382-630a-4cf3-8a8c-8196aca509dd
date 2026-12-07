"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import PopWords from "@/components/animation/PopWords";
import { backOut } from "@/components/animation/motionUtils";
import WaveEdge from "@/components/animation/WaveEdge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Question = { title?: string; question?: string; description?: string; answer?: string; reactions?: number };

type FaqCommentThreadsProps = {
  note?: string;
  title?: string;
  description?: string;
  headerLabel?: string;
  askerLabel?: string;
  avatarSrc?: string;
  avatarAlt?: string;
  items?: Question[];
  ariaLabel?: string;
  className?: string;
};

const TILTS = [-3, 2.5, -2, 3];

const FaqCommentThreads = ({
  note = "Got Questions?",
  title = "FAQ",
  description,
  items = [
    { title: "Do you design websites, or only digital products?", description: "Both. Next to app and dashboard work we design and build marketing sites, with a story first and visuals second." },
    { title: "What does a project with Bramble look like?", description: "A short discovery week, then design in two week sprints with a live prototype you can click at every review." },
    { title: "Do you build design systems, or just screens?", description: "Systems, whenever the product will outlive the launch. A shared library and tokens are what let your team keep shipping." },
    { title: "How soon can we start?", description: "We usually book four to six weeks ahead. Small brand projects can sometimes slot in sooner." },
  ],
  ariaLabel,
  className,
}: FaqCommentThreadsProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const uid = useId();

  return (
    <section
      aria-label={ariaLabel ?? title ?? "FAQ"}
      className={cn(
        "relative isolate z-[1] bg-secondary text-secondary-foreground py-[var(--section-space)] [--wave-h:clamp(4rem,12vw,12rem)]",
        className
      )}
    >
      <WaveEdge side="top" inside color="var(--background)" />
      <WaveEdge side="bottom" className="text-secondary" />

      <div className="relative mx-auto flex w-[var(--container)] flex-col items-center py-[clamp(1rem,3vw,3rem)]">
        {note && (
          <PopWords
            text={note}
            tag="p"
            className="relative z-10 mb-[0.5em] w-fit max-w-full -rotate-[7deg] px-[0.2em] font-[family-name:var(--font-display,var(--font-heading))] text-[length:var(--text-h3)] leading-[0.9] uppercase text-accent [-webkit-text-stroke:calc(var(--title-stroke,0.067em)*3)_var(--title-stroke-color,var(--card))] [paint-order:stroke_fill]"
          />
        )}
        <PopWords
          text={title}
          tag="h2"
          size="var(--text-h1)"
          className="w-full text-balance text-center font-[family-name:var(--font-heading)] font-[var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] uppercase text-primary [-webkit-text-stroke:var(--title-stroke,0.067em)_#ffffff] [paint-order:stroke_fill] [overflow-wrap:break-word]"
        />
        {description && (
          <p className="mt-4 max-w-2xl text-center font-[family-name:var(--font-body)] text-[length:var(--text-body-lg)] leading-relaxed text-secondary-foreground font-medium">
            {description}
          </p>
        )}

        <div className="mt-[calc(var(--section-space)*0.5)] flex w-full max-w-[60rem] flex-col gap-[calc(var(--gap)*1.25)]">
          {items.map((item, index) => {
            const open = openIndex === index;
            const tilt = TILTS[index % TILTS.length];
            const qText = item.question || item.title || "";
            const aText = item.answer || item.description || "";

            return (
              <motion.div
                key={index}
                initial={reduce ? false : { opacity: 0, scale: 0.85, rotate: tilt }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.5, ease: backOut(2.2), delay: (index % 4) * 0.06 }}
                className="kit-card overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`${uid}-${index}`}
                  onClick={() => setOpenIndex(open ? null : index)}
                  className="flex w-full cursor-pointer items-center justify-between gap-[1rem] px-[clamp(1.1rem,2.2vw,2rem)] py-[clamp(1rem,1.6vw,1.5rem)] text-left"
                >
                  <h3 className="min-w-0 font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1] uppercase text-foreground [overflow-wrap:break-word]">
                    {qText}
                  </h3>
                  <div
                    aria-hidden="true"
                    className={cn(
                      "relative size-[clamp(2.25rem,3vw,2.75rem)] shrink-0 rounded-full bg-primary text-primary-foreground transition-transform duration-500 ease-[cubic-bezier(0.34,1.9,0.64,1)]",
                      open && "rotate-[135deg]"
                    )}
                  >
                    <div className="absolute top-1/2 left-1/2 h-[2.5px] w-[44%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-current" />
                    <div className="absolute top-1/2 left-1/2 h-[44%] w-[2.5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-current" />
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      id={`${uid}-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.34, 1.9, 0.64, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[46rem] px-[clamp(1.1rem,2.2vw,2rem)] pb-[clamp(1.1rem,1.8vw,1.75rem)] font-[family-name:var(--font-body)] text-[length:var(--text-body-lg)] leading-[1.25] text-muted-foreground font-medium">
                        {aText}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqCommentThreads;

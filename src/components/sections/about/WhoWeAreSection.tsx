"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Heart, Sparkles, Building2, Sun, Star, BookOpen, Users } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import PopWords from "@/components/animation/PopWords";
import { backOut } from "@/components/animation/motionUtils";
import NudgeOnLeave from "@/components/animation/NudgeOnLeave";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type WhoWeAreSectionProps = {
  note?: string;
  title?: string;
  whoWeAreSubtitle?: string;
  whoWeAreParagraph1?: string;
  whoWeAreParagraph2?: string;
  whatWeDoSubtitle?: string;
  whatWeDoParagraph1?: string;
  whatWeDoParagraph2?: string;
  ariaLabel?: string;
  className?: string;
};

export default function WhoWeAreSection({
  note = "WHO WE ARE — AMAZING CREATIONS",
  title = "Discover Amazing Creations",
  whoWeAreSubtitle = "Who We Are",
  whoWeAreParagraph1 = "Amazing Creations is a child development and early learning organization serving families across Northeast Philadelphia through three convenient locations.",
  whoWeAreParagraph2 = "We believe every child deserves a safe, welcoming, and supportive environment where they can learn, explore, play, express their creativity, and grow with confidence.",
  whatWeDoSubtitle = "WHAT WE DO",
  whatWeDoParagraph1 = "We provide childcare and early learning experiences designed to support children’s development. Through creative activities, play, social interaction, and foundational learning, we encourage children to discover their abilities, develop important skills, build friendships, and prepare for their next educational steps.",
  whatWeDoParagraph2 = "Our goal is to create a warm and caring environment where every child feels valued, supported, and inspired to learn.",
  ariaLabel = "Who We Are Section",
  className = "",
}: WhoWeAreSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(containerRef, { once: true, margin: "0px 0px -10% 0px" });

  return (
    <section
      ref={containerRef}
      aria-label={ariaLabel}
      className={cn(
        "relative isolate overflow-x-clip py-[var(--section-space)] text-foreground bg-background",
        className
      )}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center">
        {/* Top Eyebrow Badge */}
        {note && (
          <PopWords
            text={note}
            tag="p"
            className="relative z-10 mb-[0.5em] w-fit max-w-full -rotate-[2deg] font-[family-name:var(--font-display,var(--font-heading))] text-[length:var(--text-h3)] leading-[0.9] uppercase text-accent [-webkit-text-stroke:calc(var(--title-stroke,0.067em)*3)_var(--title-stroke-color,transparent)] [paint-order:stroke_fill]"
          />
        )}

        {/* Section Heading */}
        {title && (
          <PopWords
            text={title}
            tag="h2"
            size="var(--text-h1)"
            className="w-full text-balance text-center font-[family-name:var(--font-heading)] font-[var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] uppercase text-primary [-webkit-text-stroke:var(--title-stroke,0em)_var(--title-stroke-color,transparent)] [paint-order:stroke_fill] [overflow-wrap:break-word]"
          />
        )}

        {/* 2-Column Cards Grid */}
        <div className="mt-[calc(var(--section-space)*0.6)] grid grid-cols-1 md:grid-cols-2 gap-[var(--gap)] w-full">
          {/* WHO WE ARE Card */}
          <motion.article
            initial={reduce ? false : { opacity: 0, scale: 0.88, y: 30, rotate: -2 }}
            animate={inView ? { opacity: 1, scale: 1, y: 0, rotate: 0 } : undefined}
            transition={{ duration: 0.55, ease: backOut(2.2), delay: 0.1 }}
            className="h-full"
          >
            <NudgeOnLeave rotate={-2} className="h-full">
              <div className="kit-card flex h-full flex-col justify-between p-[clamp(1.5rem,3vw,2.5rem)]">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase text-secondary-foreground font-semibold">
                      <Building2 className="size-3.5" />
                      {whoWeAreSubtitle}
                    </span>
                    <span className="font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase text-muted-foreground font-semibold">
                      Northeast Philly
                    </span>
                  </div>

                  <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[0.95] uppercase text-foreground">
                    WHO WE ARE — AMAZING CREATIONS
                  </h3>

                  <div className="mt-4 space-y-3 font-[family-name:var(--font-body)] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground font-medium">
                    <p>{whoWeAreParagraph1}</p>
                    <p>{whoWeAreParagraph2}</p>
                  </div>
                </div>

                {/* Bottom Tags / Highlights */}
                <div className="mt-6 pt-4 border-t border-border/60 flex flex-wrap gap-2">
                  <span className="-rotate-1 inline-block rounded-full bg-secondary/20 px-[0.7em] py-[0.2em] font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase text-secondary-foreground font-semibold">
                    <Heart className="size-3.5 text-accent inline mr-1" /> Safe & Welcoming
                  </span>
                  <span className="rotate-1 inline-block rounded-full bg-secondary/20 px-[0.7em] py-[0.2em] font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase text-secondary-foreground font-semibold">
                    <Sun className="size-3.5 text-accent inline mr-1" /> 3 Convenient Centers
                  </span>
                  <span className="-rotate-1 inline-block rounded-full bg-secondary/20 px-[0.7em] py-[0.2em] font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase text-secondary-foreground font-semibold">
                    <Star className="size-3.5 text-accent inline mr-1" /> Grow With Confidence
                  </span>
                </div>
              </div>
            </NudgeOnLeave>
          </motion.article>

          {/* WHAT WE DO Card */}
          <motion.article
            initial={reduce ? false : { opacity: 0, scale: 0.88, y: 30, rotate: 2 }}
            animate={inView ? { opacity: 1, scale: 1, y: 0, rotate: 0 } : undefined}
            transition={{ duration: 0.55, ease: backOut(2.2), delay: 0.2 }}
            className="h-full"
          >
            <NudgeOnLeave rotate={2} className="h-full">
              <div className="kit-card flex h-full flex-col justify-between p-[clamp(1.5rem,3vw,2.5rem)]">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase text-secondary-foreground font-semibold">
                      <Sparkles className="size-3.5" />
                      What We Do
                    </span>
                    <span className="font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase text-muted-foreground font-semibold">
                      Early Learning
                    </span>
                  </div>

                  <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[0.95] uppercase text-foreground">
                    {whatWeDoSubtitle}
                  </h3>

                  <div className="mt-4 space-y-3 font-[family-name:var(--font-body)] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground font-medium">
                    <p>{whatWeDoParagraph1}</p>
                    <p>{whatWeDoParagraph2}</p>
                  </div>
                </div>

                {/* Bottom Tags / Highlights */}
                <div className="mt-6 pt-4 border-t border-border/60 flex flex-wrap gap-2">
                  <span className="rotate-1 inline-block rounded-full bg-secondary/20 px-[0.7em] py-[0.2em] font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase text-secondary-foreground font-semibold">
                    <Sparkles className="size-3.5 text-accent inline mr-1" /> Creative Activities
                  </span>
                  <span className="-rotate-1 inline-block rounded-full bg-secondary/20 px-[0.7em] py-[0.2em] font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase text-secondary-foreground font-semibold">
                    <Users className="size-3.5 text-accent inline mr-1" /> Social Interaction
                  </span>
                  <span className="rotate-1 inline-block rounded-full bg-secondary/20 px-[0.7em] py-[0.2em] font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase text-secondary-foreground font-semibold">
                    <BookOpen className="size-3.5 text-accent inline mr-1" /> Foundational Learning
                  </span>
                </div>
              </div>
            </NudgeOnLeave>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

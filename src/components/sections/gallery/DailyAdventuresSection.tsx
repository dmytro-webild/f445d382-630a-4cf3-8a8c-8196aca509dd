"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  Sparkles,
  Sun,
  PartyPopper,
  Palette,
  Heart,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  Smile,
  Calendar,
  Compass,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import PopWords from "@/components/animation/PopWords";
import { backOut } from "@/components/animation/motionUtils";
import NudgeOnLeave from "@/components/animation/NudgeOnLeave";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type AdventureItem = {
  id: string;
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string;
  badge: string;
  tag: string;
  icon: typeof Palette;
  tilt: number;
  colSpan: string;
};

const ADVENTURES: AdventureItem[] = [
  {
    id: "classroom-rainbow",
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796664521448-eevpljzs.jpg",
    imageAlt:
      "Bright daycare classroom with colorful rainbow checkered floor, activity tables, and play tents",
    title: "Vibrant Rainbow Classrooms",
    description:
      "Spacious early learning sanctuary featuring rainbow floor tiles, colorful activity tables, cozy play tents, and dedicated reading corners.",
    badge: "Indoor Discovery",
    tag: "Philly Centers",
    icon: Palette,
    tilt: -2,
    colSpan: "lg:col-span-7",
  },
  {
    id: "playground-spiral",
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796664521449-wc2low24.jpg",
    imageAlt:
      "Outdoor daycare playground featuring a red spiral slide, climbing play structure, and colorful pencil fence",
    title: "Outdoor Play & Spiral Slides",
    description:
      "Safe, gated outdoor play yard equipped with a twisty spiral slide, climbing towers, and our signature crayon-pencil fence.",
    badge: "Outdoor Fun",
    tag: "Fresh Air Play",
    icon: Sun,
    tilt: 2.5,
    colSpan: "lg:col-span-5",
  },
  {
    id: "holiday-banquet",
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796664521449-suqw0zek.jpg",
    imageAlt:
      "Festive holiday celebration banquet table overflowing with cupcakes, fruit platters, snacks, and treats",
    title: "Festive Holiday Banquets",
    description:
      "Memorable seasonal celebrations featuring delicious cupcakes, fresh fruit platters, festive decor, and community warmth.",
    badge: "Special Events",
    tag: "Holiday Joy",
    icon: PartyPopper,
    tilt: -1.8,
    colSpan: "lg:col-span-4",
  },
  {
    id: "easter-crafts",
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796664521450-iykzvxx5.jpg",
    imageAlt:
      "Spring and Easter craft station with colorful buckets, custom decorated eggs, candy, and art supplies",
    title: "Creative Spring & Easter Crafts",
    description:
      "Hands-on art workshops, custom egg decorating, sensory buckets, and seasonal creative projects that inspire young minds.",
    badge: "Arts & Crafts",
    tag: "Hands-On Art",
    icon: Sparkles,
    tilt: 2,
    colSpan: "lg:col-span-4",
  },
  {
    id: "childhood-moments",
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796664521450-w5d73c1q.jpg",
    imageAlt:
      "Warm and caring daily daycare environment with happy preschool children and attentive staff",
    title: "Joyful Daily Childhood Moments",
    description:
      "Nurturing everyday routines where children build lasting friendships, confidence, and early learning milestones in a loving atmosphere.",
    badge: "Loving Care",
    tag: "Everyday Smiles",
    icon: Heart,
    tilt: -2.2,
    colSpan: "lg:col-span-4",
  },
];

type DailyAdventuresSectionProps = {
  note?: string;
  title?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
};

export default function DailyAdventuresSection({
  note = "✨ Real Daycare Life",
  title = "Joyful Daily Adventures",
  description = "Step inside our vibrant classrooms, playful outdoor yards, festive holiday parties, and hands-on creative spaces where happy childhood memories are made every day.",
  ariaLabel = "Daily Adventures and Photo Gallery Section",
  className = "",
}: DailyAdventuresSectionProps) {
  const reduce = useReducedMotion();
  const [activeModalIndex, setActiveModalIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setActiveModalIndex(index);
  };

  const closeLightbox = () => {
    setActiveModalIndex(null);
  };

  const nextImage = () => {
    if (activeModalIndex !== null) {
      setActiveModalIndex((activeModalIndex + 1) % ADVENTURES.length);
    }
  };

  const prevImage = () => {
    if (activeModalIndex !== null) {
      setActiveModalIndex(
        (activeModalIndex - 1 + ADVENTURES.length) % ADVENTURES.length
      );
    }
  };

  return (
    <section
      aria-label={ariaLabel}
      className={cn(
        "relative isolate z-10 overflow-x-clip py-[var(--section-space)] text-foreground bg-background",
        className
      )}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center">
        {/* Section Header */}
        {note && (
          <PopWords
            text={note}
            tag="p"
            className="relative z-10 mb-[0.5em] w-fit max-w-full -rotate-[6deg] font-[family-name:var(--font-display,var(--font-heading))] text-[length:var(--text-h3)] leading-[0.9] uppercase text-accent [-webkit-text-stroke:calc(var(--title-stroke,0.067em)*3)_var(--title-stroke-color,transparent)] [paint-order:stroke_fill]"
          />
        )}
        <PopWords
          text={title}
          tag="h2"
          size="var(--text-h1)"
          className="w-full text-balance text-center font-[family-name:var(--font-heading)] font-[var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] uppercase text-primary [-webkit-text-stroke:var(--title-stroke,0em)_var(--title-stroke-color,transparent)] [paint-order:stroke_fill] [overflow-wrap:break-word]"
        />
        {description && (
          <p className="mt-4 max-w-2xl text-center font-[family-name:var(--font-body)] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground font-medium">
            {description}
          </p>
        )}

        {/* Dynamic Bento Cards Grid */}
        <div className="mt-[calc(var(--section-space)*0.5)] grid grid-cols-1 gap-[var(--gap)] md:grid-cols-2 lg:grid-cols-12 w-full">
          {ADVENTURES.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <motion.article
                key={item.id}
                initial={
                  reduce
                    ? false
                    : { opacity: 0, scale: 0.88, y: 30, rotate: item.tilt * 1.5 }
                }
                whileInView={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{
                  duration: 0.55,
                  ease: backOut(2.2),
                  delay: idx * 0.08,
                }}
                className={cn("h-full", item.colSpan)}
              >
                <NudgeOnLeave rotate={item.tilt} className="h-full">
                  <div
                    onClick={() => openLightbox(idx)}
                    className="group relative kit-card flex h-full flex-col justify-between overflow-hidden cursor-pointer transition-transform duration-300 hover:-translate-y-1"
                  >
                    {/* Image Container with Zoom Overlay */}
                    <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-t-[var(--radius-card)] bg-muted/40">
                      <Media
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      {/* Top Floating Badges */}
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 font-[family-name:var(--font-heading)] text-[length:var(--text-small)] font-semibold uppercase text-secondary-foreground shadow-sm">
                          <IconComp className="size-3.5" />
                          {item.badge}
                        </span>

                        <span className="inline-flex items-center gap-1 rounded-full bg-background/90 px-3 py-1 font-[family-name:var(--font-heading)] text-[length:var(--text-small)] font-medium uppercase text-foreground shadow-sm backdrop-blur-sm">
                          <Compass className="size-3 text-accent" />
                          {item.tag}
                        </span>
                      </div>

                      {/* Lightbox Trigger Hint Icon */}
                      <div className="absolute bottom-3 right-3 z-10 flex size-9 items-center justify-center rounded-full bg-primary/80 text-primary-foreground opacity-90 backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:opacity-100">
                        <ZoomIn className="size-4" />
                      </div>

                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-40 transition-opacity duration-300 group-hover:opacity-20" />
                    </div>

                    {/* Card Body Content */}
                    <div className="flex flex-col justify-between flex-grow p-[clamp(1.25rem,2.2vw,1.75rem)]">
                      <div>
                        <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.05] uppercase text-foreground group-hover:text-accent transition-colors">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 font-[family-name:var(--font-body)] text-[length:var(--text-body)] text-muted-foreground leading-relaxed font-medium">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 flex items-center justify-between border-t border-border/60 text-[length:var(--text-small)] font-[family-name:var(--font-heading)] uppercase text-muted-foreground">
                        <span className="flex items-center gap-1 text-accent font-semibold">
                          <Smile className="size-4" />
                          Explore Photo
                        </span>
                        <span className="group-hover:translate-x-1 transition-transform">
                          View details &rarr;
                        </span>
                      </div>
                    </div>
                  </div>
                </NudgeOnLeave>
              </motion.article>
            );
          })}
        </div>

        {/* Lower Banner CTA for Daycare Tour */}
        <motion.div
          initial={reduce ? false : { scale: 0.9, opacity: 0, y: 20 }}
          whileInView={{ scale: 1, opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: backOut(2) }}
          className="mt-[calc(var(--section-space)*0.5)] w-full kit-card flex flex-col items-center justify-between gap-4 p-[clamp(1.25rem,2.5vw,2rem)] sm:flex-row bg-gradient-to-r from-secondary/15 via-muted/40 to-accent/15"
        >
          <div className="flex items-center gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md">
              <Calendar className="size-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <Sparkles className="size-4 text-accent" />
                <h4 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-none uppercase text-foreground">
                  Want To See Our Daycare Centers In Person?
                </h4>
              </div>
              <p className="mt-1 font-[family-name:var(--font-body)] text-[length:var(--text-body)] text-muted-foreground">
                We invite you and your family to tour our Castor, Ashton, or Orthodox locations today.
              </p>
            </div>
          </div>

          <a href="#contact" className="btn-primary whitespace-nowrap">
            <span className="btn-label">Schedule A Tour</span>
          </a>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeModalIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ duration: 0.3, ease: backOut(1.8) }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[var(--radius-card)] bg-background shadow-2xl border border-border"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-border p-4 sm:px-6">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-secondary px-3 py-1 font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase text-secondary-foreground font-semibold">
                    {ADVENTURES[activeModalIndex].badge}
                  </span>
                  <h4 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase text-foreground">
                    {ADVENTURES[activeModalIndex].title}
                  </h4>
                </div>

                <button
                  onClick={closeLightbox}
                  aria-label="Close modal"
                  className="flex size-10 items-center justify-center rounded-full bg-muted text-foreground transition-colors hover:bg-accent hover:text-white"
                >
                  <X className="size-5" />
                </button>
              </div>

              {/* Modal Media */}
              <div className="relative flex min-h-[300px] max-h-[60vh] w-full items-center justify-center bg-black/90 overflow-hidden">
                <Media
                  src={ADVENTURES[activeModalIndex].imageSrc}
                  alt={ADVENTURES[activeModalIndex].imageAlt}
                  className="max-h-[60vh] w-auto max-w-full object-contain"
                />

                {/* Left/Right Controls */}
                <button
                  onClick={prevImage}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-foreground shadow-lg backdrop-blur-md transition-transform hover:scale-110 hover:bg-white"
                >
                  <ChevronLeft className="size-6" />
                </button>
                <button
                  onClick={nextImage}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-foreground shadow-lg backdrop-blur-md transition-transform hover:scale-110 hover:bg-white"
                >
                  <ChevronRight className="size-6" />
                </button>
              </div>

              {/* Modal Footer */}
              <div className="p-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-card">
                <div>
                  <p className="font-[family-name:var(--font-body)] text-[length:var(--text-body-lg)] text-foreground font-medium">
                    {ADVENTURES[activeModalIndex].description}
                  </p>
                  <span className="mt-1 block font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase text-accent font-semibold">
                    {ADVENTURES[activeModalIndex].tag} &bull; Photo {activeModalIndex + 1} of {ADVENTURES.length}
                  </span>
                </div>

                <a
                  href="#contact"
                  onClick={closeLightbox}
                  className="btn-primary shrink-0"
                >
                  <span className="btn-label">Enroll Today</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

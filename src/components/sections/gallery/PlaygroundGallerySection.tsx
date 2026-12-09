"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  Sun,
  Trophy,
  Gamepad2,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  Smile,
  Compass,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import PopWords from "@/components/animation/PopWords";
import { backOut } from "@/components/animation/motionUtils";
import NudgeOnLeave from "@/components/animation/NudgeOnLeave";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type PhotoItem = {
  id: string;
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string;
  badge: string;
  tag: string;
  icon: typeof Sun;
  tilt: number;
};

const PHOTOS: PhotoItem[] = [
  {
    id: "playground-slide",
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796851140759-mu9gya1j.jpg",
    imageAlt:
      "Large colorful outdoor playground slide and climbing castle structure with towers and twin chutes",
    title: "Playground Slide & Play Castle",
    description:
      "Our vibrant outdoor play castle featuring multi-lane slides, climbing towers, and safe play surfaces where children enjoy energetic fresh-air adventures.",
    badge: "Outdoor Play",
    tag: "Playground Castle",
    icon: Sun,
    tilt: -2,
  },
  {
    id: "children-basketball",
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796851140760-533m8ey4.jpg",
    imageAlt:
      "Two children playing indoor arcade basketball game in active play room",
    title: "Children Playing Basketball",
    description:
      "Kids practicing team spirit, motor skills, and energetic fun at our dual arcade basketball shooting station.",
    badge: "Indoor Sports",
    tag: "Arcade Hoops",
    icon: Trophy,
    tilt: 2,
  },
  {
    id: "children-hockey",
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796851140761-uyyrnbks.jpg",
    imageAlt:
      "Children playing air hockey at a Marvel superhero themed game table in the daycare center",
    title: "Children Playing Hockey",
    description:
      "Children building hand-eye coordination, friendly competition, and bright smiles around our Marvel air hockey game table.",
    badge: "Active Games",
    tag: "Superhero Table",
    icon: Gamepad2,
    tilt: -1.5,
  },
  {
    id: "playground-castle-wide",
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796851329550-7sk4za2h.jpg",
    imageAlt:
      "Wide view of colorful outdoor playground castle play structure with towers and palm-tree roofs under sunny sky",
    title: "Outdoor Play Castle Panorama",
    description:
      "A full view of our grand outdoor play castle featuring vibrant multi-colored slides, climbing towers, and sunny play yards.",
    badge: "Outdoor Fun",
    tag: "Sunny Play Yard",
    icon: Sun,
    tilt: 1.5,
  },
  {
    id: "children-hoops-action",
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796851329552-qsgidu6b.jpg",
    imageAlt:
      "Two children in action shooting hoops at the indoor basketball arcade game",
    title: "Basketball Arcade Action",
    description:
      "Little athletes shooting hoops and scoring points in our vibrant indoor game zone.",
    badge: "Indoor Sports",
    tag: "Hoop Practice",
    icon: Trophy,
    tilt: -2,
  },
  {
    id: "marvel-hockey-match",
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796851329552-gphpm81d.jpg",
    imageAlt:
      "Children engaged in friendly Marvel superhero air hockey match",
    title: "Marvel Air Hockey Match",
    description:
      "Active sports play and friendly matches at our superhero themed air hockey table.",
    badge: "Active Games",
    tag: "Game Table",
    icon: Gamepad2,
    tilt: 2,
  },
];

type PlaygroundGallerySectionProps = {
  note?: string;
  title?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
};

export default function PlaygroundGallerySection({
  note = "🎈 Playground & Active Fun",
  title = "Playground Adventures & Active Games",
  description = "Explore our spacious outdoor play castle slide and engaging indoor sports areas where children stay active, build motor skills, and share playful moments.",
  ariaLabel = "Playground and Active Games Photo Section",
  className = "",
}: PlaygroundGallerySectionProps) {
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
      setActiveModalIndex((activeModalIndex + 1) % PHOTOS.length);
    }
  };

  const prevImage = () => {
    if (activeModalIndex !== null) {
      setActiveModalIndex(
        (activeModalIndex - 1 + PHOTOS.length) % PHOTOS.length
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
        {/* Section Eyebrow & Heading */}
        {note && (
          <PopWords
            text={note}
            tag="p"
            className="relative z-10 mb-[0.5em] w-fit max-w-full -rotate-[2deg] font-[family-name:var(--font-display,var(--font-heading))] text-[length:var(--text-h3)] leading-[0.9] uppercase text-accent [-webkit-text-stroke:calc(var(--title-stroke,0.067em)*3)_var(--title-stroke-color,transparent)] [paint-order:stroke_fill]"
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

        {/* 3-Column Photo Cards Grid */}
        <div className="mt-[calc(var(--section-space)*0.5)] grid grid-cols-1 md:grid-cols-3 gap-[var(--gap)] w-full">
          {PHOTOS.map((item, idx) => {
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
                  delay: idx * 0.1,
                }}
                className="h-full"
              >
                <NudgeOnLeave rotate={item.tilt} className="h-full">
                  <div
                    onClick={() => openLightbox(idx)}
                    className="group relative kit-card flex h-full flex-col justify-between overflow-hidden cursor-pointer transition-transform duration-300 hover:-translate-y-1"
                  >
                    {/* Image Container with Zoom Badge */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-[var(--radius-card)] bg-muted/40">
                      <Media
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      {/* Top Badges */}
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

                    {/* Card Body */}
                    <div className="flex flex-col justify-between flex-grow p-[clamp(1.25rem,2vw,1.75rem)]">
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
                          Expand Photo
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
                    {PHOTOS[activeModalIndex].badge}
                  </span>
                  <h4 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase text-foreground">
                    {PHOTOS[activeModalIndex].title}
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
                  src={PHOTOS[activeModalIndex].imageSrc}
                  alt={PHOTOS[activeModalIndex].imageAlt}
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
                    {PHOTOS[activeModalIndex].description}
                  </p>
                  <span className="mt-1 block font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase text-accent font-semibold">
                    {PHOTOS[activeModalIndex].tag} &bull; Photo {activeModalIndex + 1} of {PHOTOS.length}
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

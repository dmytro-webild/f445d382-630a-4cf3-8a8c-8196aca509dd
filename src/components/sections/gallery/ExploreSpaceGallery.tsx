"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Maximize2, X, ShieldCheck, MapPin } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import PopWords from "@/components/animation/PopWords";
import { backOut } from "@/components/animation/motionUtils";
import NudgeOnLeave from "@/components/animation/NudgeOnLeave";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type SpaceItem = {
  id: string;
  title: string;
  category: string;
  badge: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
};

const SPACE_ITEMS: SpaceItem[] = [
  {
    id: "exterior-playyard",
    title: "Outdoor Playground & Play Yard",
    category: "Exterior & Play Yard",
    badge: "Building Exterior",
    description: "Secure outdoor play area with custom play fort, spiral slide, and crayon fencing.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1795542410927-o7540ajs.jpg",
    imageAlt: "Colorful outdoor daycare playground with red spiral slide and crayon painted fence",
  },
  {
    id: "classroom-learning",
    title: "Bright & Creative Classrooms",
    category: "Classrooms",
    badge: "Learning Spaces",
    description: "Sunlit activity rooms with group tables, play kitchen, and reading nooks.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1795542410925-ptgqrdyk.jpg",
    imageAlt: "Bright daycare classroom with bright checkered floor and colorful activity tables",
  },
  {
    id: "creative-activity",
    title: "Hands-on Craft & Activity Zone",
    category: "Creative Play Area",
    badge: "Craft Rooms",
    description: "Dedicated activity tables stocked for seasonal art projects and group discovery.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1795542410927-45re7r3l.jpg",
    imageAlt: "Child activity table filled with colorful craft supplies and art materials",
  },
  {
    id: "festive-community",
    title: "Festive Party & Celebration Space",
    category: "Gathering Area",
    badge: "Event Space",
    description: "Welcoming space for holiday events, birthday celebrations, and snack time.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1795542410926-7o7allxj.jpg",
    imageAlt: "Festive daycare party table filled with treats and holiday decorations",
  },
  {
    id: "reception-entrance",
    title: "Welcoming Reception & Main Entrance",
    category: "Interior & Reception",
    badge: "Main Entrance",
    description: "Clean, cheerful reception hall welcoming parents and children each day.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1795542410928-7brxo8i0.jpg",
    imageAlt: "Welcoming daycare main entrance and reception hall",
  },
];

type ExploreSpaceGalleryProps = {
  note?: string;
  title?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
};

const TILTS = [4, -3, 5, -4, 3];

export default function ExploreSpaceGallery({
  note = "Our Daycare Facilities",
  title = "Explore Our Space",
  description = "Discover a welcoming, inspiring, and creative environment where children learn, play, and grow.",
  ariaLabel = "Explore Our Space Photo Gallery",
  className = "",
}: ExploreSpaceGalleryProps) {
  const reduce = useReducedMotion();
  const [selectedPhoto, setSelectedPhoto] = useState<SpaceItem | null>(null);

  return (
    <section
      aria-label={ariaLabel}
      className={cn("relative isolate overflow-x-clip py-[var(--section-space)] text-foreground bg-background", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center">
        {note && (
          <PopWords
            text={note}
            tag="p"
            className="relative z-10 mb-[0.5em] w-fit max-w-full -rotate-[5deg] font-[family-name:var(--font-display,var(--font-heading))] text-[length:var(--text-h3)] leading-[0.9] uppercase text-primary [-webkit-text-stroke:calc(var(--title-stroke,0.067em)*3)_var(--title-stroke-color,transparent)] [paint-order:stroke_fill]"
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

        {/* Sticker Photo Grid */}
        <div className="mt-[calc(var(--section-space)*0.6)] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[calc(var(--gap)*1.5)] w-full">
          {SPACE_ITEMS.map((item, idx) => {
            const tilt = TILTS[idx % TILTS.length];
            return (
              <motion.div
                key={item.id}
                initial={reduce ? false : { opacity: 0, scale: 0.8, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.55, ease: backOut(2.2), delay: idx * 0.08 }}
              >
                <NudgeOnLeave rotate={tilt} className="h-full">
                  <div className="kit-card flex flex-col h-full overflow-hidden p-4">
                    <div
                      className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-image)] shadow-[0_0_0_clamp(2.5px,0.3vw,4px)_var(--title-stroke-color)] cursor-pointer group"
                      onClick={() => setSelectedPhoto(item)}
                    >
                      <Media
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-2 left-2 rounded-full bg-card/90 px-3 py-1 font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase text-foreground">
                        {item.badge}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPhoto(item);
                        }}
                        className="absolute bottom-2 right-2 size-8 rounded-full bg-black/60 flex items-center justify-center text-white"
                        aria-label={`Enlarge photo ${item.title}`}
                      >
                        <Maximize2 className="size-4" />
                      </button>
                    </div>

                    <div className="mt-4 flex flex-col justify-between grow">
                      <div>
                        <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[0.95] uppercase text-foreground">
                          {item.title}
                        </h3>
                        <p className="mt-2 font-[family-name:var(--font-body)] text-[length:var(--text-body)] text-muted-foreground font-medium">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </NudgeOnLeave>
              </motion.div>
            );
          })}
        </div>

        {/* Footer Trust Note */}
        <div className="mt-[calc(var(--section-space)*0.4)] flex flex-wrap items-center justify-center gap-6 rounded-full bg-card px-8 py-3 shadow-[0_0_0_2px_var(--title-stroke-color)] font-[family-name:var(--font-heading)] text-[length:var(--text-body)] uppercase text-foreground">
          <div className="flex items-center gap-2">
            <ShieldCheck className="size-5 text-emerald-500" />
            <span>Clean & Safe Facilities</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-2">
            <MapPin className="size-5 text-accent" />
            <span>Castor, Ashton & Orthodox</span>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-[var(--radius-card)] bg-card p-4 shadow-2xl border-4 border-white flex flex-col"
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="absolute right-4 top-4 z-10 rounded-full bg-black/60 p-2 text-white hover:bg-black/90"
                aria-label="Close"
              >
                <X className="size-5" />
              </button>

              <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-image)] bg-black max-h-[65vh]">
                <Media
                  src={selectedPhoto.imageSrc}
                  alt={selectedPhoto.imageAlt}
                  className="size-full object-contain"
                />
              </div>

              <div className="p-4 space-y-1">
                <span className="font-[family-name:var(--font-heading)] text-sm uppercase text-accent">
                  {selectedPhoto.badge}
                </span>
                <h3 className="font-[family-name:var(--font-heading)] text-2xl uppercase text-foreground">
                  {selectedPhoto.title}
                </h3>
                <p className="font-[family-name:var(--font-body)] text-base text-muted-foreground font-medium">
                  {selectedPhoto.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Maximize2, X, ShieldCheck, MapPin, Camera, Eye } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import PopWords from "@/components/animation/PopWords";
import { backOut } from "@/components/animation/motionUtils";
import NudgeOnLeave from "@/components/animation/NudgeOnLeave";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type SpaceItem = {
  id: string;
  title: string;
  category: string;
  badge: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  editorialNote?: string;
};

const DEFAULT_SPACE_ITEMS: SpaceItem[] = [
  {
    id: "graduation-ceremony",
    title: "The Grand Graduation Gala",
    category: "Editorial Ceremony",
    badge: "SURREAL EDITION",
    description: "A cinematic celebration of young graduates adorned in vibrant red & blue gowns and golden diplomas under dramatic spotlighting.",
    editorialNote: "VOGUE SURREAL // ISSUE 01 • CINEMATIC LIGHTING & ART DIRECTION",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796662969793-k0jjscde.jpg?_wi=2",
    imageAlt: "Children at preschool graduation ceremony holding diplomas in caps and gowns",
  },
  {
    id: "checkered-sanctuary",
    title: "Checkered Emerald Sanctuary",
    category: "Classroom Architecture",
    badge: "HIGH FASHION INTERIOR",
    description: "An avant-garde play haven boasting golden-green checkered geometry and luminous sunbeams across early learning activity nodes.",
    editorialNote: "ARCHITECTURAL DIGEST // SURREAL SPACES • AMBIENT SUNBEAMS",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796662969792-nlyq0ojx.jpg?_wi=2",
    imageAlt: "Spacious daycare classroom featuring vibrant yellow and green checkered flooring",
  },
  {
    id: "autumn-feast",
    title: "Wonderland Autumn Banquet",
    category: "Festive Gastronomy",
    badge: "EDITORIAL CUISINE",
    description: "A surreal feast table overflowing with artisanal cupcakes, floating jack-o'-lantern spheres, and dramatic Halloween party lighting.",
    editorialNote: "LUXURY LIFE // HALLOWEEN EDITION • DRAMATIC CHIAROSCURO",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796662969791-1b831op9.jpg?_wi=2",
    imageAlt: "Lavish Halloween celebration table filled with cupcakes, balloons and festive treats",
  },
  {
    id: "cobalt-monolith",
    title: "Azure Monolith Campus",
    category: "Architectural Landmark",
    badge: "LUXURY EXTERIOR",
    description: "The striking flagship facility standing tall in royal midnight azure with brilliant golden horizon framing and custom walkway geometry.",
    editorialNote: "MODERN ARCHITECTURE // MONOLITH SERIES • GOLDEN HOUR LIGHT",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796662969792-lahin1zl.jpg?_wi=2",
    imageAlt: "Exterior building view of Amazing Creations 3 featuring royal blue facade with yellow trim",
  },
  {
    id: "surreal-moments",
    title: "Celestial Play World",
    category: "Surreal Moments",
    badge: "EDITORIAL HIGHLIGHT",
    description: "A captivating portrait of imaginative early learning captured through high-end cinematic lens direction and artistic light focus.",
    editorialNote: "CINEMATIC VISION // PORTRAIT SERIES • ETHERIAL GLOW",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796662969793-yzlirlb7.jpg?_wi=1",
    imageAlt: "Cinematic portrait showcasing childhood wonder and creative discovery",
  },
];

type ExploreSpaceGalleryProps = {
  note?: string;
  title?: string;
  description?: string;
  items?: SpaceItem[];
  ariaLabel?: string;
  className?: string;
};

const TILTS = [3, -2, 4, -3, 2];

export default function ExploreSpaceGallery({
  note = "High-End Editorial Showcase",
  title = "Cinematic Visual Experience",
  description = "Step inside a surreal editorial world where everyday daycare moments are reimagined through dramatic lighting, artistic perspective, and luxury magazine art direction.",
  items = DEFAULT_SPACE_ITEMS,
  ariaLabel = "Explore Our Space Photo Gallery",
  className = "",
}: ExploreSpaceGalleryProps) {
  const reduce = useReducedMotion();
  const [selectedPhoto, setSelectedPhoto] = useState<SpaceItem | null>(null);

  return (
    <section
      aria-label={ariaLabel}
      className={cn("relative isolate z-10 overflow-x-clip py-[var(--section-space)] text-foreground bg-background", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center">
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

        {/* Editorial Photo Grid */}
        <div className="mt-[calc(var(--section-space)*0.6)] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[var(--gap)] w-full">
          {items.map((item, idx) => {
            const tilt = TILTS[idx % TILTS.length];
            return (
              <motion.div
                key={item.id}
                initial={reduce ? false : { opacity: 0, scale: 0.9, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.6, ease: backOut(2.2), delay: idx * 0.08 }}
              >
                <NudgeOnLeave rotate={tilt} className="h-full">
                  <div className="kit-card group relative flex flex-col h-full overflow-hidden p-[clamp(1.25rem,2.5vw,1.75rem)] transition-transform duration-300 hover:scale-[1.01]">
                    
                    {/* Cinematic Photo Frame */}
                    <div
                      className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-image)] cursor-pointer bg-black"
                      onClick={() => setSelectedPhoto(item)}
                    >
                      <Media
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      
                      {/* Film Light Leak Vignette */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-75 group-hover:opacity-50 transition-opacity duration-500 pointer-events-none" />

                      {/* Editorial Badge Overlay */}
                      <span className="absolute top-3 left-3 inline-flex items-center rounded-full bg-secondary px-3 py-1 font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase text-secondary-foreground shadow-md">
                        {item.badge}
                      </span>

                      {/* View Lens Button */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPhoto(item);
                        }}
                        className="absolute bottom-3 right-3 size-9 rounded-full bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground flex items-center justify-center transition-all duration-300 shadow-md hover:scale-110"
                        aria-label={`Enlarge editorial photo ${item.title}`}
                      >
                        <Maximize2 className="size-4" />
                      </button>

                      {/* Camera Spec Tag */}
                      <div className="absolute bottom-3 left-3 flex items-center gap-1.5 font-[family-name:var(--font-heading)] text-xs tracking-wider text-white/90 uppercase">
                        <Camera className="size-3.5 text-secondary" />
                        <span>35MM • SURREAL</span>
                      </div>
                    </div>

                    {/* Editorial Text Content */}
                    <div className="mt-4 flex flex-col justify-between grow">
                      <div>
                        {item.editorialNote && (
                          <p className="text-xs font-[family-name:var(--font-heading)] tracking-wider text-accent uppercase mb-1 font-semibold">
                            {item.editorialNote}
                          </p>
                        )}
                        <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[0.95] uppercase text-foreground group-hover:text-accent transition-colors duration-300">
                          {item.title}
                        </h3>
                        <p className="mt-2 font-[family-name:var(--font-body)] text-[length:var(--text-body)] text-muted-foreground font-medium leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between">
                        <span className="text-xs font-[family-name:var(--font-heading)] uppercase text-accent font-bold">
                          {item.category}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedPhoto(item)}
                          className="inline-flex items-center gap-1.5 font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase text-primary hover:text-accent transition-colors"
                        >
                          <Eye className="size-4" />
                          <span>View Story</span>
                        </button>
                      </div>
                    </div>

                  </div>
                </NudgeOnLeave>
              </motion.div>
            );
          })}
        </div>

        {/* Footer Editorial Stamp */}
        <div className="kit-card mt-[calc(var(--section-space)*0.5)] flex flex-wrap items-center justify-center gap-6 px-8 py-3.5 font-[family-name:var(--font-heading)] text-[length:var(--text-body)] uppercase text-foreground">
          <div className="flex items-center gap-2">
            <ShieldCheck className="size-5 text-accent" />
            <span>High-Fashion Art Direction</span>
          </div>
          <span className="text-accent">•</span>
          <div className="flex items-center gap-2">
            <MapPin className="size-5 text-accent" />
            <span>Castor, Ashton & Orthodox Centers</span>
          </div>
        </div>
      </div>

      {/* Editorial Lightbox Modal */}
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
              className="kit-card relative max-h-[92vh] w-full max-w-4xl overflow-hidden p-6 shadow-2xl flex flex-col bg-card text-card-foreground border-2 border-border"
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="absolute right-4 top-4 z-20 rounded-full bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground p-2 transition-colors"
                aria-label="Close modal"
              >
                <X className="size-5" />
              </button>

              <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-image)] bg-black max-h-[65vh] group">
                <Media
                  src={selectedPhoto.imageSrc}
                  alt={selectedPhoto.imageAlt}
                  className="size-full object-contain"
                />
                <div className="absolute top-4 left-4 rounded-full bg-secondary text-secondary-foreground px-3 py-1 font-[family-name:var(--font-heading)] text-xs font-bold uppercase tracking-wider shadow-md">
                  {selectedPhoto.badge}
                </div>
              </div>

              <div className="mt-4 space-y-2">
                {selectedPhoto.editorialNote && (
                  <p className="text-xs font-[family-name:var(--font-heading)] tracking-wider text-accent uppercase font-semibold">
                    {selectedPhoto.editorialNote}
                  </p>
                )}
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] leading-[0.95] uppercase text-foreground">
                  {selectedPhoto.title}
                </h3>
                <p className="font-[family-name:var(--font-body)] text-[length:var(--text-body)] text-muted-foreground font-medium leading-relaxed">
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

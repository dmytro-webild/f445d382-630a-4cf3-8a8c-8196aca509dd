"use client";

import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import PopWords from "@/components/animation/PopWords";
import { backOut } from "@/components/animation/motionUtils";
import NudgeOnLeave from "@/components/animation/NudgeOnLeave";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Project = {
  title: string;
  description?: string;
  date?: string;
  tags?: string[];
  imageSrc: string;
  imageAlt?: string;
  href?: string;
  intro?: string;
  story?: string;
  characters?: string[];
  world?: string;
  funFact?: string;
};

type GalleryFolderStackProps = {
  note?: string;
  title?: string;
  description?: string;
  tabLabel?: string;
  linkText?: string;
  fileLabel?: string;
  items?: Project[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: Project[] = [
  { title: "Kroma — Identity & motion system", date: "2024", description: "A comprehensive brand system with adaptive typography, kinetic graphics, and generative patterns.", tags: ["Brand Identity", "Motion", "Design System"], imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1795539907729-otbhav9p.jpg?_wi=1", imageAlt: "Animated cartoon children playing", href: "#" },
  { title: "Velo — Spatial Audio Interface", date: "2023", description: "Next-generation audio suite featuring real-time spatial positioning and reactive UI nodes.", tags: ["UI/UX", "Audio", "3D Web"], imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1795539907731-z5szt3fr.jpg?_wi=1", imageAlt: "Magical cartoon storytime scene", href: "#" },
  { title: "Aura — Generative Light Sculpture", date: "2024", description: "Interactive installation driven by environmental sensors and procedural shaders.", tags: ["Installation", "WebGL", "Sensors"], imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1795539907731-eywoyn9b.jpg?_wi=2", imageAlt: "Group activity and cartoon play", href: "#" },
  { title: "Orbit — Autonomous Data Engine", date: "2023", description: "Real-time analytics dashboard with predictive node mapping and fluid layouts.", tags: ["Dashboard", "Analytics", "Data Vis"], imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1795539907732-769380mm.jpg?_wi=2", imageAlt: "Children crafting with cartoon building blocks", href: "#" },
];

const TILTS = [3, -4, 5, -3];

const FolderStickerCard = ({ item, index, tabLabel, linkText }: { item: Project; index: number; tabLabel: string; linkText: string }) => {
  const reduce = useReducedMotion();
  const tilt = TILTS[index % TILTS.length];

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 0.85, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.55, ease: backOut(2.2), delay: (index % 4) * 0.1 }}
      className="w-full"
    >
      <NudgeOnLeave rotate={tilt} className="w-full">
        <div className="kit-card flex flex-col md:flex-row overflow-hidden p-[clamp(1.25rem,2.5vw,2rem)] gap-[clamp(1.25rem,2.5vw,2rem)] border border-amber-500/20 shadow-[0_15px_40px_rgba(0,0,0,0.08)]">
          {/* Photo Column with Cinematic Editorial Frame */}
          <div className="relative w-full md:w-1/2 aspect-[4/3] overflow-hidden rounded-[var(--radius-image)] shadow-[0_10px_30px_rgba(217,119,6,0.2)] bg-black group">
            <Media
              src={item.imageSrc}
              alt={item.imageAlt || item.title}
              className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
            />
            {/* Film Vignette & Light Flare */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-75 group-hover:opacity-50 transition-opacity duration-500 pointer-events-none" />
            <div className="absolute top-3 left-3 rounded-full bg-black/75 backdrop-blur-md px-3 py-1 font-[family-name:var(--font-heading)] text-xs uppercase tracking-wider text-amber-300 border border-amber-400/30">
              VOGUE SURREAL FEATURE
            </div>
          </div>

          {/* Details Column */}
          <div className="w-full md:w-1/2 flex flex-col justify-between items-start">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="rounded-full bg-secondary px-3 py-1 font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase text-secondary-foreground">
                  {tabLabel} {String(index + 1).padStart(2, "0")}
                </span>
                {item.date && (
                  <span className="font-[family-name:var(--font-body)] text-[length:var(--text-small)] uppercase text-muted-foreground">
                    {item.date}
                  </span>
                )}
              </div>

              <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[0.95] uppercase text-foreground">
                {item.title}
              </h3>

              {(item.intro || item.description) && (
                <p className="mt-3 font-[family-name:var(--font-body)] text-[length:var(--text-body)] leading-[1.3] text-muted-foreground font-medium">
                  {item.intro || item.description}
                </p>
              )}

              {item.story && (
                <p className="mt-2 text-xs font-[family-name:var(--font-body)] text-foreground/80 italic">
                  📖 {item.story}
                </p>
              )}

              {item.tags && item.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="rounded-full bg-tint-1/30 px-2.5 py-0.5 font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase text-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {item.href && (
              <a href={item.href} className="btn-link mt-6">
                <span>{linkText}</span>
                <span>→</span>
              </a>
            )}
          </div>
        </div>
      </NudgeOnLeave>
    </motion.div>
  );
};

const GalleryFolderStack = ({
  note = "explore our work!",
  title = "Featured works",
  description = "A showcase of what happens when curiosity drives the process.",
  tabLabel = "Project",
  linkText = "View project",
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: GalleryFolderStackProps) => {
  return (
    <section
      aria-label={ariaLabel || title || "Featured works"}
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

        <div className="mt-[calc(var(--section-space)*0.6)] flex flex-col gap-[calc(var(--gap)*1.5)] w-full">
          {items.map((item, index) => (
            <FolderStickerCard key={index} item={item} index={index} tabLabel={tabLabel} linkText={linkText} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default GalleryFolderStack;

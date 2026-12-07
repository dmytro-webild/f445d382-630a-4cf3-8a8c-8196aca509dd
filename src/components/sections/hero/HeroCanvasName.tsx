"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Clock, Sparkles } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import PopWords from "@/components/animation/PopWords";
import PeelSticker from "@/components/animation/PeelSticker";
import WaveEdge from "@/components/animation/WaveEdge";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Cta = { text: string; href?: string };
type Avatar = { imageSrc: string; imageAlt?: string };

type HeroCanvasNameProps = {
  note?: string;
  title?: string;
  notes?: string[];
  status?: string;
  description?: string;
  primaryButton?: Cta;
  tags?: string[];
  avatars?: Avatar[];
  timeZone?: string;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const formatTime = (timeZone?: string) => {
  try {
    return new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", second: "2-digit", timeZone }).format(new Date());
  } catch {
    return new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", second: "2-digit" }).format(new Date());
  }
};

/* 3D Cartoon Vectors */

const SmilingSun3D = ({ className = "size-20" }: { className?: string }) => (
  <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFF566" />
        <stop offset="70%" stopColor="#FFC700" />
        <stop offset="100%" stopColor="#FF9900" />
      </radialGradient>
    </defs>
    <g stroke="#FF9900" strokeWidth="7" strokeLinecap="round">
      <line x1="60" y1="12" x2="60" y2="2" />
      <line x1="60" y1="108" x2="60" y2="118" />
      <line x1="12" y1="60" x2="2" y2="60" />
      <line x1="108" y1="60" x2="118" y2="60" />
      <line x1="26" y1="26" x2="18" y2="18" />
      <line x1="94" y1="94" x2="102" y2="102" />
      <line x1="26" y1="94" x2="18" y2="102" />
      <line x1="94" y1="26" x2="102" y2="18" />
    </g>
    <circle cx="60" cy="60" r="34" fill="url(#sunGlow)" stroke="#FFFFFF" strokeWidth="4" />
    <circle cx="44" cy="67" r="6" fill="#FF6B6B" opacity="0.6" />
    <circle cx="76" cy="67" r="6" fill="#FF6B6B" opacity="0.6" />
    <circle cx="46" cy="54" r="4.5" fill="#1E293B" />
    <circle cx="48" cy="52" r="1.5" fill="#FFFFFF" />
    <circle cx="74" cy="54" r="4.5" fill="#1E293B" />
    <circle cx="76" cy="52" r="1.5" fill="#FFFFFF" />
    <path d="M 46 66 Q 60 78 74 66" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" fill="none" />
  </svg>
);

const CartoonTree3D = ({ className = "w-40 h-56" }: { className?: string }) => (
  <svg viewBox="0 0 160 220" fill="none" className={className} aria-hidden="true">
    <path d="M70 120 Q65 170 45 210 L115 210 Q95 170 90 120 Z" fill="#8B4513" stroke="#4A250B" strokeWidth="3" />
    <circle cx="80" cy="90" r="50" fill="#52C41A" stroke="#225413" strokeWidth="4" />
    <circle cx="45" cy="110" r="38" fill="#76E037" stroke="#225413" strokeWidth="4" />
    <circle cx="115" cy="110" r="38" fill="#76E037" stroke="#225413" strokeWidth="4" />
    <circle cx="80" cy="60" r="42" fill="#95F24D" stroke="#FFFFFF" strokeWidth="3" />
    <circle cx="60" cy="75" r="7" fill="#FF477E" />
    <circle cx="60" cy="75" r="3" fill="#FFD166" />
    <circle cx="100" cy="85" r="7" fill="#FF9F1C" />
    <circle cx="100" cy="85" r="3" fill="#FFFFFF" />
  </svg>
);

const Butterfly3D = ({ className = "size-8" }: { className?: string }) => (
  <svg viewBox="0 0 60 60" fill="none" className={className} aria-hidden="true">
    <path d="M30 30 Q10 5 5 25 Q0 40 30 35 Z" fill="#FF9F1C" stroke="#FFFFFF" strokeWidth="2" />
    <path d="M30 30 Q50 5 55 25 Q60 40 30 35 Z" fill="#FF9F1C" stroke="#FFFFFF" strokeWidth="2" />
    <ellipse cx="30" cy="30" rx="3" ry="12" fill="#1E293B" />
  </svg>
);

const HeroCanvasName = ({
  note = "✨ Welcome to Our Magical World! 🎨",
  title = "AMAZING CREATIONS",
  notes = ["🏫 3 Loving Philly Centers", "⏰ Open Daily 6:00 AM – 6:00 PM"],
  status = "🌈 Now Enrolling Little Explorers at Castor, Ashton & Orthodox! 🧸",
  description = "Where little dreamers play, learn, and grow every single day! Discover three loving Philly centers filled with fun adventures, creative discoveries, and warm smiles.",
  primaryButton = { text: "Enroll Today!", href: "#contact" },
  tags,
  avatars = [],
  timeZone,
  introDelay = 0.2,
  ariaLabel,
  className = "",
}: HeroCanvasNameProps) => {
  const reduce = useReducedMotion();
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => setTime(formatTime(timeZone));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return (
    <section
      aria-label={ariaLabel || "Hero"}
      className={cn(
        "relative isolate overflow-x-clip pt-[clamp(6rem,12vw,9rem)] pb-[calc(var(--section-space)*1.2)] text-foreground bg-gradient-to-b from-background via-[#eefcf3] to-background",
        className
      )}
    >
      {/* Wave Edge bottom transition */}
      <WaveEdge side="bottom" className="text-background" />

      {/* Decorative background 3D elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
        <motion.div
          animate={reduce ? false : { rotate: [0, 6, -6, 0], y: [0, -6, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-16 left-6 md:left-20"
        >
          <SmilingSun3D className="size-16 md:size-24" />
        </motion.div>

        <motion.div
          animate={reduce ? false : { rotate: [0, 2, -2, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-12 left-2 hidden md:block"
        >
          <CartoonTree3D className="w-36 h-52" />
        </motion.div>

        <motion.div
          animate={reduce ? false : { y: [0, -12, 0], x: [0, 8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-24 right-1/4"
        >
          <Butterfly3D className="size-8" />
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto flex w-[var(--container)] flex-col items-center text-center">
        {/* Live Clock & Note Pill */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-card px-4 py-1.5 shadow-[0_0_0_2px_var(--title-stroke-color)] font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase text-foreground">
            <Clock className="size-4 text-primary animate-pulse" />
            <span>{time || "6:00 AM – 6:00 PM"}</span>
          </div>
          {note && (
            <div className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-4 py-1.5 shadow-[0_0_0_2px_var(--title-stroke-color)] font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase text-secondary-foreground -rotate-2">
              <Sparkles className="size-4 text-amber-300" />
              <span>{note}</span>
            </div>
          )}
        </div>

        {/* Big PopWords Title */}
        <PopWords
          text={title}
          tag="h1"
          delay={introDelay}
          size="var(--text-h1)"
          className="w-full max-w-[90vw] text-balance font-[family-name:var(--font-heading)] font-[var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] uppercase text-primary [-webkit-text-stroke:var(--title-stroke,0.067em)_var(--title-stroke-color,transparent)] [paint-order:stroke_fill] [overflow-wrap:break-word] drop-shadow-md"
        />

        {/* Status Pill */}
        {status && (
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: introDelay + 0.3 }}
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-card px-5 py-2 shadow-[0_0_0_2px_var(--title-stroke-color)] font-[family-name:var(--font-heading)] text-[length:var(--text-body)] uppercase text-foreground"
          >
            <span className="size-2.5 rounded-full bg-emerald-500 animate-ping" />
            <span>{status}</span>
          </motion.div>
        )}

        {/* Main Content Grid: Description & 3D Cartoon Photo Frame */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center w-full max-w-5xl">
          {/* Left Text Box */}
          <div className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left">
            {description && (
              <p className="font-[family-name:var(--font-body)] text-[length:var(--text-body-lg)] leading-relaxed text-foreground font-medium bg-card/80 p-5 rounded-[var(--radius-card)] shadow-[0_0_0_3px_var(--title-stroke-color)] backdrop-blur-sm">
                {description}
              </p>
            )}

            {/* Note Badges */}
            {((notes && notes.length > 0) || (tags && tags.length > 0)) && (
              <div className="mt-4 flex flex-wrap gap-2 justify-center md:justify-start">
                {notes?.map((n, i) => (
                  <span
                    key={i}
                    className="inline-block rounded-lg bg-tint-1/30 px-3 py-1 font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase text-foreground border border-tint-1"
                  >
                    {n}
                  </span>
                ))}
                {tags?.map((t, i) => (
                  <span
                    key={`tag-${i}`}
                    className="inline-block rounded-lg bg-secondary/30 px-3 py-1 font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase text-foreground border border-secondary"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}

            {/* Primary CTA Button */}
            {primaryButton && (
              <div className="mt-6 flex justify-center md:justify-start">
                <a href={primaryButton.href ?? "#contact"} className="btn-primary text-[length:var(--text-body-lg)] px-8 py-3">
                  <span className="btn-label">{primaryButton.text}</span>
                </a>
              </div>
            )}
          </div>

          {/* Right Image Frame with Surreal Editorial Styling */}
          <div className="md:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-md aspect-[4/3] rounded-[var(--radius-card)] overflow-hidden shadow-[0_20px_50px_rgba(217,119,6,0.25)] border-2 border-amber-400/40 bg-black group">
              <Media
                src="https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796662969793-k0jjscde.jpg"
                alt="Preschool graduation ceremony with children in red and blue gowns"
                className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-75 pointer-events-none" />
              <div className="absolute top-3 left-3 rounded-full bg-amber-500/90 text-black px-3 py-1 font-[family-name:var(--font-heading)] text-xs uppercase tracking-wider font-bold shadow-md">
                EDITORIAL SURREAL ISSUE
              </div>
              <div className="absolute bottom-3 left-3 right-3 text-left">
                <p className="text-[10px] font-mono tracking-widest text-amber-300 uppercase">
                  CINEMATIC ART DIRECTION
                </p>
                <h3 className="font-[family-name:var(--font-heading)] text-lg uppercase text-white drop-shadow-md">
                  The Grand Ceremony
                </h3>
              </div>
            </div>

            {/* Character Avatars / Photo Badges */}
            {avatars && avatars.length > 0 && (
              <div className="mt-4 flex items-center gap-3">
                {avatars.slice(0, 3).map((av, idx) => (
                  <PeelSticker
                    key={idx}
                    imageSrc={av.imageSrc}
                    imageAlt={av.imageAlt}
                    rotate={(idx % 2 === 0 ? 1 : -1) * 8}
                    className="size-12 rounded-full overflow-hidden shadow-[0_0_0_2px_#fbbf24]"
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroCanvasName;

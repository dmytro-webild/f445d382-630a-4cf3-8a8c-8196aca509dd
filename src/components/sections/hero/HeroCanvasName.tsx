"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Clock, Sparkles, Heart, Phone, ChevronRight, Star } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import PopWords from "@/components/animation/PopWords";
import PeelSticker from "@/components/animation/PeelSticker";
import WaveEdge from "@/components/animation/WaveEdge";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Cta = { text: string; href?: string };
type Avatar = { imageSrc: string; imageAlt?: string };

export type HeroCanvasNameProps = {
  note?: string;
  title?: string;
  notes?: string[];
  status?: string;
  description?: string;
  primaryButton?: Cta;
  secondaryButton?: Cta;
  tags?: string[];
  avatars?: Avatar[];
  timeZone?: string;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const MAIN_ILLUSTRATION_URL =
  "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796663912842-pbr2lryn.jpg";

const formatTime = (timeZone?: string) => {
  try {
    return new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      timeZone,
    }).format(new Date());
  } catch {
    return new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date());
  }
};

/* 3D Decorative SVG Primitives */

const SmilingSun3D = ({ className = "size-24" }: { className?: string }) => (
  <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="sunGlowGrad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFF785" />
        <stop offset="65%" stopColor="#FFC700" />
        <stop offset="100%" stopColor="#FF9100" />
      </radialGradient>
      <filter id="sunDropShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#FF9100" floodOpacity="0.4" />
      </filter>
    </defs>
    <g stroke="#FF8800" strokeWidth="8" strokeLinecap="round" filter="url(#sunDropShadow)">
      <line x1="60" y1="12" x2="60" y2="2" />
      <line x1="60" y1="108" x2="60" y2="118" />
      <line x1="12" y1="60" x2="2" y2="60" />
      <line x1="108" y1="60" x2="118" y2="60" />
      <line x1="26" y1="26" x2="18" y2="18" />
      <line x1="94" y1="94" x2="102" y2="102" />
      <line x1="26" y1="94" x2="18" y2="102" />
      <line x1="94" y1="26" x2="102" y2="18" />
    </g>
    <circle cx="60" cy="60" r="36" fill="url(#sunGlowGrad)" stroke="#FFFFFF" strokeWidth="4" />
    <circle cx="43" cy="67" r="7" fill="#FF5252" opacity="0.6" />
    <circle cx="77" cy="67" r="7" fill="#FF5252" opacity="0.6" />
    <circle cx="45" cy="54" r="5" fill="#1E293B" />
    <circle cx="47" cy="52" r="2" fill="#FFFFFF" />
    <circle cx="75" cy="54" r="5" fill="#1E293B" />
    <circle cx="77" cy="52" r="2" fill="#FFFFFF" />
    <path d="M 44 65 Q 60 79 76 65" stroke="#1E293B" strokeWidth="4.5" strokeLinecap="round" fill="none" />
  </svg>
);

const Crayon3D = ({
  color = "#FF477E",
  shadowColor = "#C9184A",
  className = "w-12 h-24",
}: {
  color?: string;
  shadowColor?: string;
  className?: string;
}) => (
  <svg viewBox="0 0 60 120" fill="none" className={className} aria-hidden="true">
    <path d="M15 30 L30 5 L45 30 Z" fill={color} />
    <rect x="15" y="30" width="30" height="75" rx="4" fill={color} />
    <rect x="15" y="45" width="30" height="15" fill="#FFFFFF" opacity="0.35" />
    <rect x="15" y="75" width="30" height="15" fill="#FFFFFF" opacity="0.35" />
    <rect x="15" y="30" width="30" height="75" rx="4" stroke={shadowColor} strokeWidth="3" fill="none" />
    <path d="M 20 35 L 20 100" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
  </svg>
);

const Butterfly3D = ({ className = "size-10" }: { className?: string }) => (
  <svg viewBox="0 0 60 60" fill="none" className={className} aria-hidden="true">
    <path d="M30 30 Q10 2 2 24 Q-2 42 30 36 Z" fill="#FF9F1C" stroke="#FFFFFF" strokeWidth="2.5" />
    <path d="M30 30 Q50 2 58 24 Q62 42 30 36 Z" fill="#FF007F" stroke="#FFFFFF" strokeWidth="2.5" />
    <circle cx="16" cy="18" r="4" fill="#FFE5EC" />
    <circle cx="44" cy="18" r="4" fill="#FFE5EC" />
    <ellipse cx="30" cy="30" rx="3.5" ry="14" fill="#1E293B" />
  </svg>
);

const PaintSplat3D = ({
  color = "#A855F7",
  className = "size-16",
}: {
  color?: string;
  className?: string;
}) => (
  <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
    <path
      d="M50 15 Q65 5 75 25 Q95 25 85 50 Q100 70 75 80 Q60 95 45 80 Q25 95 15 75 Q-5 60 15 40 Q5 20 30 25 Z"
      fill={color}
      stroke="#FFFFFF"
      strokeWidth="3.5"
    />
    <circle cx="40" cy="40" r="6" fill="#FFFFFF" opacity="0.4" />
    <circle cx="75" cy="15" r="4" fill={color} />
    <circle cx="10" cy="70" r="5" fill={color} />
  </svg>
);

const RibbonBanner = ({ text = "Where Foundations and Futures are Created ❤️" }: { text?: string }) => (
  <div className="relative inline-flex items-center justify-center my-3 px-6 md:px-10 py-2.5 bg-amber-400 text-blue-950 font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-bold tracking-wide rounded-full shadow-[0_8px_20px_rgba(251,191,36,0.4)] border-3 border-amber-200 -rotate-1 hover:rotate-0 transition-transform duration-300">
    <span className="drop-shadow-sm flex items-center gap-2">
      {text}
    </span>
  </div>
);

const HeroCanvasName = ({
  note = "✨ Welcome to Our Magical World! 🎨",
  title = "AMAZING CREATIONS",
  notes = ["🏫 3 Loving Philly Centers", "⏰ Open Daily 6:00 AM – 6:00 PM"],
  status = "🌈 Enrolling Little Explorers at Castor, Ashton & Orthodox! 🧸",
  description = "Where little dreamers play, learn, and grow every single day! Discover three loving Philly centers filled with fun adventures, creative discoveries, and warm smiles.",
  primaryButton = { text: "🎉 Enroll Today!", href: "#contact" },
  secondaryButton = { text: "📍 Explore 3 Locations", href: "#locations" },
  tags = ["🎨 Creative Early Learning", "📍 Northeast Philly", "🧸 Safe & Nurturing Environment"],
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
        "relative isolate overflow-x-clip pt-[clamp(5rem,10vw,7.5rem)] pb-[calc(var(--section-space)*1.3)] text-foreground bg-gradient-to-b from-[#fdf2fe] via-[#f0f7ff] to-[#fffdf5]",
        className
      )}
    >
      {/* Wave Edge bottom transition */}
      <WaveEdge side="bottom" className="text-background" />

      {/* Dynamic Background Multi-Color Gradient Blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-r from-purple-300/40 via-pink-300/40 via-yellow-200/50 via-cyan-300/40 to-emerald-300/40 blur-3xl rounded-full opacity-80" />
        <div className="absolute top-1/3 -left-20 w-[450px] h-[450px] bg-pink-400/20 blur-3xl rounded-full" />
        <div className="absolute top-1/2 -right-20 w-[450px] h-[450px] bg-cyan-400/20 blur-3xl rounded-full" />

        {/* Floating 3D Cartoon Background Elements */}
        {/* Smiling Sun */}
        <motion.div
          animate={reduce ? false : { rotate: [0, 8, -8, 0], y: [0, -8, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-8 left-4 md:left-12 z-10"
        >
          <SmilingSun3D className="size-20 md:size-28" />
        </motion.div>

        {/* Floating Butterflies */}
        <motion.div
          animate={reduce ? false : { y: [0, -14, 0], x: [0, 10, 0], rotate: [-4, 6, -4] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-14 right-8 md:right-24 z-10"
        >
          <Butterfly3D className="size-10 md:size-14" />
        </motion.div>

        {/* Floating Crayons Left & Right */}
        <motion.div
          animate={reduce ? false : { y: [0, -12, 0], rotate: [-15, -8, -15] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-48 left-6 md:left-16 hidden sm:block z-10"
        >
          <Crayon3D color="#FF477E" shadowColor="#C9184A" className="w-10 h-20 md:w-12 md:h-24" />
        </motion.div>

        <motion.div
          animate={reduce ? false : { y: [0, 14, 0], rotate: [18, 25, 18] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-64 right-6 md:right-16 hidden sm:block z-10"
        >
          <Crayon3D color="#36C5F0" shadowColor="#0284C7" className="w-10 h-20 md:w-12 md:h-24" />
        </motion.div>

        <motion.div
          animate={reduce ? false : { y: [0, -10, 0], rotate: [12, 4, 12] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-32 left-10 hidden md:block z-10"
        >
          <Crayon3D color="#FF9F1C" shadowColor="#D97706" className="w-10 h-20" />
        </motion.div>

        {/* Paint Splatters */}
        <motion.div
          animate={reduce ? false : { scale: [1, 1.08, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-36 left-1/4 hidden lg:block opacity-90"
        >
          <PaintSplat3D color="#A855F7" className="size-14" />
        </motion.div>

        <motion.div
          animate={reduce ? false : { scale: [1, 1.1, 1] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-44 right-1/4 hidden lg:block opacity-90"
        >
          <PaintSplat3D color="#EC4899" className="size-16" />
        </motion.div>
      </div>

      {/* Main Container */}
      <div className="relative z-10 mx-auto flex w-[var(--container)] flex-col items-center text-center">
        {/* Header Top Pills & Live Philly Clock */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-md px-4 py-1.5 shadow-[0_4px_15px_rgba(0,0,0,0.08)] border border-pink-200 font-[family-name:var(--font-heading)] text-[length:var(--text-small)] font-semibold text-slate-800">
            <Clock className="size-4 text-pink-500 animate-pulse" />
            <span>Philly Time: {time || "6:00 AM – 6:00 PM"}</span>
          </div>
          {note && (
            <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-amber-500 text-white px-5 py-1.5 shadow-[0_4px_15px_rgba(236,72,153,0.3)] font-[family-name:var(--font-heading)] text-[length:var(--text-small)] font-bold uppercase tracking-wide -rotate-1">
              <Sparkles className="size-4 text-amber-200 animate-bounce" />
              <span>{note}</span>
            </div>
          )}
        </div>

        {/* Rainbow 3D Title */}
        <div className="relative mb-2">
          <PopWords
            text={title}
            tag="h1"
            delay={introDelay}
            size="var(--text-display)"
            className="w-full max-w-[95vw] text-balance font-[family-name:var(--font-heading)] font-black leading-[1.05] tracking-tight uppercase bg-gradient-to-r from-purple-600 via-pink-500 via-amber-500 via-emerald-500 to-cyan-500 bg-clip-text text-transparent [paint-order:stroke_fill] drop-shadow-[0_6px_12px_rgba(168,85,247,0.25)]"
          />
        </div>

        {/* 3D Golden Ribbon Sub-heading */}
        <RibbonBanner text="Where Foundations and Futures are Created ❤️" />

        {/* Status Enrolling Pill */}
        {status && (
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: introDelay + 0.3 }}
            className="mt-2 inline-flex items-center gap-2.5 rounded-full bg-white/95 backdrop-blur-md px-5 py-2 shadow-[0_6px_20px_rgba(59,130,246,0.15)] border-2 border-emerald-400 font-[family-name:var(--font-heading)] text-[length:var(--text-body)] font-bold text-slate-800"
          >
            <span className="size-3 rounded-full bg-emerald-500 animate-ping" />
            <span>{status}</span>
          </motion.div>
        )}

        {/* CENTRAL HERO VISUAL SHOWCASE: Uploaded Illustration */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 25, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: introDelay + 0.2 }}
          className="mt-8 relative w-full max-w-4xl"
        >
          {/* Multi-layered Rainbow Showcase Frame */}
          <div className="relative rounded-[2.5rem] p-3 sm:p-5 bg-gradient-to-tr from-purple-400 via-pink-400 via-yellow-300 via-emerald-400 to-cyan-400 shadow-[0_25px_70px_-15px_rgba(168,85,247,0.4)] border-4 border-white">
            <div className="relative rounded-[2rem] overflow-hidden bg-white shadow-inner">
              <Media
                src={MAIN_ILLUSTRATION_URL}
                alt="Amazing Creations illustration showing happy diverse cartoon children playing in a lush green garden with a smiling sun, tree, rainbow, blocks, crayons, and flowers"
                className="w-full h-auto max-h-[600px] object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />

              {/* Decorative Overlay Glass Stickers */}
              <div className="absolute top-4 left-4 sm:top-6 sm:left-6 rounded-2xl bg-white/90 backdrop-blur-md px-4 py-2 shadow-lg border border-pink-200 flex items-center gap-2 font-[family-name:var(--font-heading)] text-xs sm:text-sm font-bold text-slate-800">
                <Sparkles className="size-4 text-amber-500 animate-spin" />
                <span>3D Preschool Wonderland</span>
              </div>

              <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 rounded-2xl bg-amber-400/95 text-blue-950 backdrop-blur-md px-4 py-2 shadow-lg border border-amber-200 flex items-center gap-2 font-[family-name:var(--font-heading)] text-xs sm:text-sm font-extrabold uppercase">
                <Heart className="size-4 text-red-500 fill-red-500" />
                <span>Castor • Ashton • Orthodox</span>
              </div>
            </div>
          </div>

          {/* Floating Decorative Stars */}
          <div className="absolute -top-6 -right-4 sm:-top-8 sm:-right-6 text-amber-400 animate-bounce">
            <Star className="size-10 sm:size-14 fill-amber-400 drop-shadow-md" />
          </div>
          <div className="absolute -bottom-6 -left-4 sm:-bottom-8 sm:-left-6 text-pink-500">
            <Star className="size-8 sm:size-12 fill-pink-400 drop-shadow-md" />
          </div>
        </motion.div>

        {/* Welcoming Description & Features Grid */}
        <div className="mt-8 flex flex-col items-center w-full max-w-3xl">
          {description && (
            <div className="relative rounded-3xl bg-white/90 backdrop-blur-md p-6 sm:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.06)] border-2 border-purple-200 text-center">
              <p className="font-[family-name:var(--font-body)] text-[length:var(--text-body-lg)] leading-relaxed text-slate-700 font-medium">
                {description}
              </p>

              {/* Badges & Tags */}
              <div className="mt-5 flex flex-wrap gap-2.5 justify-center">
                {notes?.map((n, i) => (
                  <span
                    key={`note-${i}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 text-purple-900 px-4 py-1.5 font-[family-name:var(--font-heading)] text-[length:var(--text-small)] font-bold border border-purple-200 shadow-sm"
                  >
                    {n}
                  </span>
                ))}
                {tags?.map((t, i) => (
                  <span
                    key={`tag-${i}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-pink-100 text-pink-900 px-4 py-1.5 font-[family-name:var(--font-heading)] text-[length:var(--text-small)] font-bold border border-pink-200 shadow-sm"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Prominent Colorful ENROLL NOW Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
            {/* Primary Action ENROLL NOW Button */}
            <a
              href={primaryButton?.href ?? "#contact"}
              className="group relative inline-flex items-center justify-center gap-3 px-10 py-4 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 text-white font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-extrabold uppercase tracking-wider shadow-[0_10px_30px_rgba(236,72,153,0.4)] border-3 border-white/60 transition-all duration-300 hover:scale-105 active:scale-98 hover:shadow-[0_15px_40px_rgba(236,72,153,0.6)]"
            >
              <Sparkles className="size-6 text-yellow-300 animate-pulse" />
              <span>{primaryButton?.text || "🎉 Enroll Today!"}</span>
              <ChevronRight className="size-6 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            {/* Secondary Action / Call Us Button */}
            <a
              href={secondaryButton?.href ?? "#locations"}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/95 text-cyan-900 hover:text-cyan-950 font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] font-bold uppercase tracking-wide shadow-[0_6px_20px_rgba(0,0,0,0.08)] border-2 border-cyan-400 transition-all duration-300 hover:scale-105 hover:bg-cyan-50"
            >
              <Phone className="size-5 text-cyan-600" />
              <span>{secondaryButton?.text || "📍 Explore 3 Locations"}</span>
            </a>
          </div>

          {/* Quick Call Direct Info */}
          <div className="mt-4 flex items-center justify-center gap-2 text-slate-600 font-[family-name:var(--font-heading)] text-sm font-semibold">
            <span>Direct Philly Phone:</span>
            <a
              href="tel:2156094499"
              className="text-purple-700 hover:text-purple-900 underline font-bold"
            >
              (215) 609-4499
            </a>
          </div>

          {/* Avatars Sticker Row */}
          {avatars && avatars.length > 0 && (
            <div className="mt-6 flex items-center gap-3">
              <span className="font-[family-name:var(--font-heading)] text-xs font-bold text-slate-500 uppercase tracking-wider">
                Happy Preschoolers:
              </span>
              <div className="flex -space-x-2">
                {avatars.slice(0, 4).map((av, idx) => (
                  <PeelSticker
                    key={idx}
                    imageSrc={av.imageSrc}
                    imageAlt={av.imageAlt}
                    rotate={(idx % 2 === 0 ? 1 : -1) * 6}
                    className="size-11 rounded-full overflow-hidden shadow-md border-2 border-amber-300"
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroCanvasName;

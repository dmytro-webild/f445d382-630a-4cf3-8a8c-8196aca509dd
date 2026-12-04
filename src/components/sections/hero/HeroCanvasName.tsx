import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Clock, Sparkles } from "lucide-react";
import { useCoverNext } from "@/components/kit/sectionNeighbour";
import { useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";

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

const NOTE_SLOTS = [
  { tone: "bg-amber-100/90 text-amber-950 border-2 border-amber-300 shadow-md rounded-2xl", place: "left-[-1.5rem] top-[-2.8rem] origin-bottom-left", tilt: 6 },
  { tone: "bg-sky-100/90 text-sky-950 border-2 border-sky-300 shadow-md rounded-2xl", place: "right-[-1.5rem] top-[-2.6rem] origin-bottom-right", tilt: -5 },
];

const TAG_SLOTS = [
  { tone: "bg-pink-100/90 text-pink-950 border-2 border-pink-300 shadow-md rounded-full", place: "left-[4%] top-[60%]", tilt: 5 },
  { tone: "bg-emerald-100/90 text-emerald-950 border-2 border-emerald-300 shadow-md rounded-full", place: "right-[16%] top-[55%]", tilt: -8 },
];

const AVATAR_SLOTS = [
  { place: "left-[3%] bottom-[12%] lg:left-[7%] lg:top-[44%]", drift: ["translate3d(0px,0px,0)", "translate3d(1rem,-0.75rem,0)", "translate3d(-0.5rem,1rem,0)", "translate3d(0px,0px,0)"], duration: 9 },
  { place: "right-[3%] bottom-[20%] lg:right-[8%] lg:top-[58%]", drift: ["translate3d(0px,0px,0)", "translate3d(-1rem,0.75rem,0)", "translate3d(0.5rem,-1rem,0)", "translate3d(0px,0px,0)"], duration: 11 },
];

const TITLE_COLORS = [
  "#FF3B64", // Vibrant Rose
  "#FF9F1C", // Bright Amber
  "#00BBF9", // Sky Blue
  "#10B981", // Mint Green
  "#9B5DE5", // Soft Purple
  "#F15BB5", // Pink
  "#FF5400", // Coral Orange
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const formatTime = (timeZone?: string) => {
  try {
    return new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", second: "2-digit", timeZone }).format(new Date());
  } catch {
    return new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", second: "2-digit" }).format(new Date());
  }
};

/* Decorative SVG Components */
const SunSVG = ({ className = "size-16" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
    <circle cx="50" cy="50" r="24" fill="#FFD166" />
    <g stroke="#FF9F1C" strokeWidth="4" strokeLinecap="round">
      <line x1="50" y1="12" x2="50" y2="4" />
      <line x1="50" y1="88" x2="50" y2="96" />
      <line x1="12" y1="50" x2="4" y2="50" />
      <line x1="88" y1="50" x2="96" y2="50" />
      <line x1="23" y1="23" x2="17" y2="17" />
      <line x1="77" y1="77" x2="83" y2="83" />
      <line x1="23" y1="77" x2="17" y2="83" />
      <line x1="77" y1="23" x2="83" y2="17" />
    </g>
    <circle cx="43" cy="46" r="2.5" fill="#334155" />
    <circle cx="57" cy="46" r="2.5" fill="#334155" />
    <path d="M 43 54 Q 50 60 57 54" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" fill="none" />
  </svg>
);

const FluffyCloudSVG = ({ className = "w-28 h-16", fill = "#FFFFFF", stroke = "#BAE6FD" }: { className?: string; fill?: string; stroke?: string }) => (
  <svg viewBox="0 0 120 70" className={className} fill="none" aria-hidden="true">
    <path
      d="M20 55 C10 55 5 45 12 38 C8 28 18 18 30 22 C38 10 58 10 68 20 C78 12 95 18 95 30 C105 32 110 42 102 50 C108 55 100 62 90 60 C80 65 30 65 20 55 Z"
      fill={fill}
      stroke={stroke}
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
  </svg>
);

const RainbowArcSVG = ({ className = "w-40 h-24" }: { className?: string }) => (
  <svg viewBox="0 0 160 100" fill="none" className={className} aria-hidden="true">
    <path d="M 10 90 A 70 70 0 0 1 150 90" stroke="#FF477E" strokeWidth="9" strokeLinecap="round" opacity="0.9" />
    <path d="M 24 90 A 56 56 0 0 1 136 90" stroke="#FFB703" strokeWidth="9" strokeLinecap="round" opacity="0.9" />
    <path d="M 38 90 A 42 42 0 0 1 122 90" stroke="#06D6A0" strokeWidth="9" strokeLinecap="round" opacity="0.9" />
    <path d="M 52 90 A 28 28 0 0 1 108 90" stroke="#118AB2" strokeWidth="9" strokeLinecap="round" opacity="0.9" />
    <path d="M 66 90 A 14 14 0 0 1 94 90" stroke="#9B5DE5" strokeWidth="7" strokeLinecap="round" opacity="0.9" />
  </svg>
);

const BubbleSVG = ({ className = "size-10", fill = "rgba(255,255,255,0.7)" }: { className?: string; fill?: string }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <circle cx="20" cy="20" r="18" fill={fill} stroke="#ffffff" strokeWidth="2" />
    <ellipse cx="13" cy="13" rx="4" ry="2" fill="#ffffff" opacity="0.9" transform="rotate(-30 13 13)" />
  </svg>
);

const StarSparkleSVG = ({ className = "size-6", color = "#FFD166" }: { className?: string; color?: string }) => (
  <svg viewBox="0 0 24 24" fill={color} className={className} aria-hidden="true">
    <path d="M12 2L14.7 9.3L22 12L14.7 14.7L12 22L9.3 14.7L2 12L9.3 9.3L12 2Z" />
  </svg>
);

const CrayonSVG = ({ className = "size-8" }: { className?: string }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <path d="M10 30L6 34V37H9L13 33L10 30Z" fill="#FF3B64" />
    <path d="M10 30L26 14L29 17L13 33L10 30Z" fill="#00BBF9" />
    <path d="M26 14L30 10L33 13L29 17L26 14Z" fill="#FF9F1C" />
    <path d="M30 10L34 6L37 9L33 13L30 10Z" fill="#10B981" />
  </svg>
);

const BuildingBlocksSVG = ({ className = "size-8" }: { className?: string }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <rect x="4" y="24" width="18" height="18" rx="4" fill="#FF3B64" />
    <text x="13" y="37" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="900" fontFamily="'Fredoka', sans-serif">A</text>
    <rect x="26" y="24" width="18" height="18" rx="4" fill="#00BBF9" />
    <text x="35" y="37" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="900" fontFamily="'Fredoka', sans-serif">B</text>
    <rect x="15" y="5" width="18" height="18" rx="4" fill="#FF9F1C" />
    <text x="24" y="18" textAnchor="middle" fill="#1e293b" fontSize="13" fontWeight="900" fontFamily="'Fredoka', sans-serif">C</text>
  </svg>
);

const HeroCanvasName = ({
  note = "✨ Welcome to Our Magical World! 🎨",
  title = "AMAZING CREATIONS",
  notes = ["🏫 3 Loving Philly Centers", "⏰ Open Daily 6:00 AM – 6:00 PM"],
  status = "🌈 Now Enrolling Little Explorers at Castor, Ashton & Orthodox! 🧸",
  description = "Where little dreamers play, learn, and grow every single day! Discover three loving Philly centers filled with fun adventures, creative discoveries, and warm smiles. 🎨✨🚀",
  primaryButton = { text: "🎉 Enroll Today!", href: "#contact" },
  tags = ["🎨 Creative Early Learning", "📍 Northeast Philly"],
  avatars = [],
  timeZone,
  introDelay = 0,
  ariaLabel,
  className = "",
}: HeroCanvasNameProps) => {
  const ref = useRef<HTMLElement>(null);
  useCoverNext(ref);
  const reduce = !!useReducedMotion();
  const live = !reduce;
  const { ease, base } = useKitMotion();
  const [time, setTime] = useState("");
  const chars = Array.from(description);
  const typeStart = introDelay + 0.9;
  const [typed, setTyped] = useState(live ? 0 : chars.length);

  useEffect(() => {
    const tick = () => setTime(formatTime(timeZone));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  useEffect(() => {
    if (!live) {
      setTyped(chars.length);
      return;
    }
    let count = 0;
    let interval = 0;
    const begin = window.setTimeout(() => {
      interval = window.setInterval(() => {
        count += 1;
        setTyped(count);
        if (count >= chars.length) window.clearInterval(interval);
      }, 35);
    }, typeStart * 1000);
    return () => {
      window.clearTimeout(begin);
      window.clearInterval(interval);
    };
  }, [live, chars.length, typeStart]);

  const { scrollYProgress: hold } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const stageScale = useTransform(hold, (v) => (live ? 1 - clamp01(v) * 0.05 : 1));
  const shade = useTransform(hold, (v) => (live ? clamp01(v) * 0.25 : 0));

  const rise = (delay: number) =>
    live ? { initial: { opacity: 0, y: "1.2rem" }, animate: { opacity: 1, y: "0rem" }, transition: { duration: base, ease, delay } } : {};

  const pop = (delay: number, tilt: number) =>
    live
      ? {
          initial: { scale: 0.6, rotate: tilt + 8, opacity: 0 },
          animate: { scale: 1, rotate: tilt, opacity: 1 },
          transition: { type: "spring" as const, stiffness: 400, damping: 16, delay, opacity: { duration: 0.15, delay } },
        }
      : { style: { rotate: tilt } };

  const size = `min(var(--text-display), ${(118 / Math.max(Array.from(title).length, 6)).toFixed(2)}vw)`;
  const words = description.split(" ");
  const wordStarts = words.map((_, index) => words.slice(0, index).reduce((sum, word) => sum + Array.from(word).length + 1, 0));

  return (
    <section ref={ref} aria-label={ariaLabel || "Hero section"} data-scene className={`${live ? "relative -mb-[100svh] h-[200svh]" : "relative h-svh"} ${className}`}>
      <div className="sticky top-0 h-svh overflow-hidden bg-gradient-to-b from-[#fefce8] via-[#e0f2fe] via-[#fce7f3] to-[#dcfce7]">
        
        {/* Soft Background Pattern & Confetti Dots */}
        <div className="absolute inset-0 pointer-events-none opacity-40 mix-blend-multiply bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px]" />

        {/* Floating Decorative Shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-[1]">
          {/* Smiling Sun (Top Left) */}
          <motion.div
            animate={live ? { rotate: [0, 8, -8, 0], y: [0, -6, 0] } : undefined}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 left-6 sm:left-14 opacity-90 hidden sm:block"
          >
            <SunSVG className="size-16 sm:size-20" />
          </motion.div>

          {/* Rainbow Arc (Top Right) */}
          <motion.div
            animate={live ? { y: [0, -8, 0], scale: [1, 1.03, 1] } : undefined}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-8 right-8 sm:right-20 opacity-85 hidden md:block"
          >
            <RainbowArcSVG className="w-36 h-20 sm:w-48 sm:h-28" />
          </motion.div>

          {/* Floating Clouds */}
          <motion.div
            animate={live ? { x: [-12, 16, -12], y: [-4, 6, -4] } : undefined}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 left-4 sm:left-1/5 opacity-90"
          >
            <FluffyCloudSVG className="w-24 h-14 sm:w-32 sm:h-20" fill="#ffffff" stroke="#bae6fd" />
          </motion.div>

          <motion.div
            animate={live ? { x: [12, -14, 12], y: [4, -6, 4] } : undefined}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-24 right-6 sm:right-1/4 opacity-90"
          >
            <FluffyCloudSVG className="w-28 h-16 sm:w-36 sm:h-22" fill="#ffffff" stroke="#fbcfe8" />
          </motion.div>

          <motion.div
            animate={live ? { x: [-8, 12, -8], y: [6, -4, 6] } : undefined}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-24 left-10 opacity-75 hidden lg:block"
          >
            <FluffyCloudSVG className="w-32 h-18" fill="#ffffff" stroke="#bbf7d0" />
          </motion.div>

          {/* Floating Bubbles */}
          <motion.div
            animate={live ? { y: [0, -20, 0], opacity: [0.6, 0.9, 0.6] } : undefined}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/3 left-10 hidden sm:block"
          >
            <BubbleSVG className="size-10 sm:size-12" fill="rgba(255, 255, 255, 0.75)" />
          </motion.div>

          <motion.div
            animate={live ? { y: [0, -18, 0], opacity: [0.5, 0.8, 0.5] } : undefined}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-1/2 right-12 hidden sm:block"
          >
            <BubbleSVG className="size-8 sm:size-10" fill="rgba(254, 240, 138, 0.65)" />
          </motion.div>

          <motion.div
            animate={live ? { y: [0, -15, 0], opacity: [0.6, 0.9, 0.6] } : undefined}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-32 right-1/3 hidden md:block"
          >
            <BubbleSVG className="size-9" fill="rgba(251, 207, 232, 0.7)" />
          </motion.div>

          {/* Floating Stars */}
          <motion.div
            animate={live ? { rotate: [0, 20, 0], scale: [1, 1.2, 1] } : undefined}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-28 left-1/3"
          >
            <StarSparkleSVG className="size-6 sm:size-7" color="#FFD166" />
          </motion.div>

          <motion.div
            animate={live ? { rotate: [0, -25, 0], scale: [1, 1.25, 1] } : undefined}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute top-36 right-1/3"
          >
            <StarSparkleSVG className="size-6 sm:size-8" color="#FF477E" />
          </motion.div>

          <motion.div
            animate={live ? { rotate: [0, 30, 0], scale: [1, 1.15, 1] } : undefined}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
            className="absolute bottom-28 right-16 hidden sm:block"
          >
            <StarSparkleSVG className="size-7" color="#00BBF9" />
          </motion.div>
        </div>

        <motion.div style={{ scale: stageScale }} className="relative h-full w-full will-change-transform z-[2]">
          
          {/* Header Live Clock Badge */}
          <motion.div
            {...rise(introDelay)}
            className="absolute left-1/2 -translate-x-1/2 top-[3.25rem] z-[45] flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-1.5 font-mono text-xs sm:text-sm font-bold tracking-wide text-slate-800 shadow-md border-2 border-amber-300/80 backdrop-blur-md pointer-events-none tabular-nums"
            aria-label={`Current time: ${time}`}
          >
            <Clock className="size-4 text-amber-500 animate-pulse" aria-hidden="true" />
            <span>{time || " "}</span>
          </motion.div>

          {/* Character Avatars */}
          {avatars.slice(0, 2).map((avatar, i) => (
            <motion.div key={`${avatar.imageSrc}-${i}`} {...pop(introDelay + 0.5 + i * 0.08, 0)} className={`absolute z-[2] ${AVATAR_SLOTS[i].place}`}>
              <motion.div
                animate={live ? { transform: AVATAR_SLOTS[i].drift } : undefined}
                transition={{ duration: AVATAR_SLOTS[i].duration, repeat: Infinity, ease: "easeInOut" }}
                className="rounded-full rounded-bl-none bg-white p-1 shadow-lg border-2 border-amber-300"
              >
                <Media src={avatar.imageSrc} alt={avatar.imageAlt ?? ""} aria-hidden={!avatar.imageAlt} loading="eager" decoding="async" className="size-[3rem] rounded-full object-cover lg:size-[3.5rem]" />
              </motion.div>
            </motion.div>
          ))}

          {/* Floating Tag Badges */}
          {tags.slice(0, 2).map((tag, i) => (
            <motion.div key={`${tag}-${i}`} {...pop(introDelay + 0.55 + i * 0.06, TAG_SLOTS[i].tilt)} className={`absolute z-[2] hidden lg:block ${TAG_SLOTS[i].place}`}>
              <p className={`whitespace-nowrap px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider ${TAG_SLOTS[i].tone}`}>
                {tag}
              </p>
            </motion.div>
          ))}

          <div className="relative z-[3] mx-auto flex h-full w-[var(--container)] flex-col items-center justify-center pt-[5.5rem] text-center">
            
            {/* Note / Subheadline Banner */}
            {note && (
              <motion.div {...rise(introDelay + 0.1)} className="mb-[clamp(0.75rem,1.5vw,1.25rem)] flex flex-col items-center relative">
                <div className="flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 shadow-md border-2 border-pink-200 backdrop-blur-sm">
                  <Sparkles className="size-4 text-amber-500 animate-spin" style={{ animationDuration: '4s' }} />
                  <p className="font-['Fredoka',sans-serif] text-[length:var(--text-body-lg)] font-bold text-slate-800 tracking-wide">
                    {note}
                  </p>
                  <Sparkles className="size-4 text-pink-500 animate-pulse" />
                </div>
              </motion.div>
            )}

            {/* Headline Card */}
            <div className="relative max-w-full">
              {notes.slice(0, 2).map((item, i) => (
                <motion.p
                  key={`${item}-${i}`}
                  {...pop(introDelay + 0.45 + i * 0.06, NOTE_SLOTS[i].tilt)}
                  className={`absolute z-[1] hidden max-w-[16rem] px-4 py-2.5 text-left font-['Fredoka',sans-serif] text-sm font-semibold leading-snug lg:block ${NOTE_SLOTS[i].tone} ${NOTE_SLOTS[i].place}`}
                >
                  {item}
                </motion.p>
              ))}

              {/* Decorative Crayon & Building Blocks Floating near Headline */}
              <motion.div
                {...pop(introDelay + 0.4, 10)}
                className="absolute -top-8 -left-12 hidden sm:flex items-center gap-1.5 rounded-full bg-white/95 p-2.5 shadow-md border-2 border-amber-300 z-10 pointer-events-none"
              >
                <CrayonSVG className="size-7 sm:size-8" />
                <StarSparkleSVG className="size-4" color="#FFD166" />
              </motion.div>

              <motion.div
                {...pop(introDelay + 0.5, -8)}
                className="absolute -bottom-8 -right-12 hidden sm:flex items-center gap-1.5 rounded-full bg-white/95 p-2.5 shadow-md border-2 border-sky-300 z-10 pointer-events-none"
              >
                <BuildingBlocksSVG className="size-7 sm:size-8" />
                <StarSparkleSVG className="size-4" color="#00BBF9" />
              </motion.div>

              {/* Headline Container */}
              <div className="rounded-3xl bg-white/80 p-3 sm:p-5 shadow-xl border-4 border-white/90 backdrop-blur-sm">
                <motion.h1
                  initial={live ? { y: "105%" } : false}
                  animate={{ y: "0%" }}
                  transition={{ duration: base, ease, delay: introDelay + 0.3 }}
                  style={{ fontSize: size, fontFamily: "'Fredoka', 'Quicksand', system-ui, sans-serif" }}
                  className="whitespace-nowrap uppercase leading-none font-extrabold tracking-wide drop-shadow-sm select-none"
                >
                  {Array.from(title).map((char, idx) => (
                    <span
                      key={idx}
                      style={{
                        color: char === " " ? "transparent" : TITLE_COLORS[idx % TITLE_COLORS.length],
                        WebkitTextStroke: "1px rgba(255,255,255,0.8)",
                      }}
                      className="inline-block hover:scale-110 transition-transform duration-200 cursor-default"
                    >
                      {char === " " ? "\u00A0" : char}
                    </span>
                  ))}
                </motion.h1>
              </div>
            </div>

            {/* Status Pill */}
            {status && (
              <motion.div {...rise(introDelay + 0.6)} className="mt-[clamp(1rem,2vw,1.5rem)] flex items-center justify-center">
                <div className="flex items-center gap-2 rounded-full bg-emerald-100/90 px-4 py-1.5 border-2 border-emerald-300 text-emerald-950 shadow-sm backdrop-blur-sm">
                  <div aria-hidden="true" className="size-3 shrink-0 rounded-full bg-emerald-500 animate-ping" />
                  <p className="font-['Fredoka',sans-serif] text-xs sm:text-sm font-semibold tracking-wide">{status}</p>
                </div>
              </motion.div>
            )}

            {/* Description Text */}
            {description && (
              <div className="mt-[clamp(1.25rem,3.5svh,2.5rem)] max-w-[38rem] text-balance font-['Quicksand',sans-serif] text-[length:var(--text-body-lg)] sm:text-2xl font-bold leading-relaxed text-slate-800 bg-white/70 p-4 sm:p-5 rounded-2xl border-2 border-white/80 shadow-md backdrop-blur-sm">
                <p className="sr-only">{description}</p>
                {words.map((word, i) => {
                  const start = wordStarts[i];
                  const visible = Array.from(word).slice(0, Math.max(0, typed - start)).join("");
                  const caret = live && typed < chars.length && typed >= start && typed <= start + Array.from(word).length;
                  return (
                    <div key={`${word}-${i}`} aria-hidden="true" className={`relative inline-block ${i < words.length - 1 ? "mr-[0.25em]" : ""}`}>
                      <div className="invisible">{word}</div>
                      <div className="absolute inset-0 flex whitespace-nowrap">
                        {visible}
                        {caret && <div className="ml-[0.05em] h-[1.05em] w-[2.5px] self-center bg-amber-500 animate-pulse" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Call to Action Button */}
            {primaryButton && (
              <motion.div {...rise(introDelay + 0.75)} className="mt-[clamp(1.5rem,4svh,2.5rem)]">
                <motion.a
                  href={primaryButton.href ?? "#"}
                  whileHover={{ scale: 1.06, y: -3 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#ff6b4a] via-[#ff477e] to-[#f72585] px-8 py-4 text-xl font-extrabold text-white shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-white/60 font-['Fredoka',sans-serif] tracking-wide"
                >
                  <span>{primaryButton.text}</span>
                  <span className="flex size-8 items-center justify-center rounded-full bg-white/25 text-white">
                    <svg viewBox="0 0 20 20" className="size-5 fill-current" stroke="currentColor" strokeWidth="2.5">
                      <path d="M4 5l5 5-5 5M11 5l5 5-5 5" />
                    </svg>
                  </span>
                </motion.a>
              </motion.div>
            )}

          </div>
        </motion.div>
        {live && <motion.div aria-hidden="true" style={{ opacity: shade }} className="pointer-events-none absolute inset-0 z-[8] bg-black" />}
      </div>
    </section>
  );
};

export default HeroCanvasName;

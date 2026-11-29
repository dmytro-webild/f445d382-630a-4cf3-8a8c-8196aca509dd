import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  Heart,
  Sparkles,
  Puzzle,
  BookOpen,
  Users,
  GraduationCap,
  ArrowRight,
  Smile,
  Star,
  Blocks,
  Sun,
  SmilePlus,
  Compass
} from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Service = {
  title: string;
  description?: string;
  tags?: string[];
  href?: string;
  linkText?: string;
};

type ServicesCanvasBoardProps = {
  note?: string;
  title?: string;
  description?: string;
  items?: Service[];
  linkText?: string;
  ariaLabel?: string;
  className?: string;
};

// Sticker styles for tags with bright green, blue, yellow, orange, and pink accents
const STICKER_STYLES = [
  {
    bg: "bg-[#e6f9f0] text-emerald-950 border-2 border-[#2fbc81]",
    shadow: "shadow-[3px_3px_0px_#2fbc81]",
    hoverColor: "hover:bg-[#d0f5e3]",
  },
  {
    bg: "bg-[#e6f7ff] text-sky-950 border-2 border-[#36c5f0]",
    shadow: "shadow-[3px_3px_0px_#36c5f0]",
    hoverColor: "hover:bg-[#ccf0ff]",
  },
  {
    bg: "bg-[#fff8e6] text-amber-950 border-2 border-[#ecb22e]",
    shadow: "shadow-[3px_3px_0px_#ecb22e]",
    hoverColor: "hover:bg-[#ffefc2]",
  },
  {
    bg: "bg-[#ffeef2] text-rose-950 border-2 border-[#e01e5a]",
    shadow: "shadow-[3px_3px_0px_#e01e5a]",
    hoverColor: "hover:bg-[#ffd6e0]",
  },
  {
    bg: "bg-[#fff3e6] text-orange-950 border-2 border-[#ff8c38]",
    shadow: "shadow-[3px_3px_0px_#ff8c38]",
    hoverColor: "hover:bg-[#ffe2cc]",
  },
];

const TAG_ICONS: Record<string, { icon: typeof Heart; emoji: string }> = {
  "Friendship": { icon: Heart, emoji: "💖" },
  "Empathy": { icon: SmilePlus, emoji: "🤗" },
  "Group Play": { icon: Users, emoji: "🙌" },
  "Sharing": { icon: Puzzle, emoji: "🎁" },
  "Letters & Numbers": { icon: Blocks, emoji: "🔤" },
  "Discovery": { icon: Star, emoji: "🔍" },
  "Storytelling": { icon: BookOpen, emoji: "📖" },
  "Puzzles": { icon: Puzzle, emoji: "🧩" },
};

const CARD_CONFIGS = [
  {
    // Social Bonds - Green Theme
    bgGradient: "bg-gradient-to-br from-[#eefbf5] via-[#f3fcf7] to-[#fffdf5]",
    borderColor: "border-2 border-[#2fbc81]/40 hover:border-[#2fbc81]",
    accentBg: "bg-[#2fbc81]",
    accentText: "text-[#1b7a52]",
    lightBadge: "bg-[#2fbc81]/15 text-[#1b7a52]",
    tiltClass: "md:-rotate-1",
    hoverRotate: 0.5,
    icon: Heart,
    emojiHeader: "💖",
    pillTag: "Social & Emotional Growth",
    subBg: "bg-[#2fbc81]/10 border-2 border-dashed border-[#2fbc81]/30",
    visualItems: [
      { label: "Gentle Friendships", emoji: "💚" },
      { label: "Empathy Building", emoji: "🤗" },
      { label: "Group Cooperation", emoji: "🧩" },
      { label: "Joyful Sharing", emoji: "🌟" },
    ],
  },
  {
    // Early Learning - Blue Theme
    bgGradient: "bg-gradient-to-br from-[#eff9fe] via-[#f4fbff] to-[#fff9fc]",
    borderColor: "border-2 border-[#36c5f0]/40 hover:border-[#36c5f0]",
    accentBg: "bg-[#36c5f0]",
    accentText: "text-[#0d7396]",
    lightBadge: "bg-[#36c5f0]/15 text-[#0d7396]",
    tiltClass: "md:rotate-1",
    hoverRotate: -0.5,
    icon: GraduationCap,
    emojiHeader: "🔤",
    pillTag: "Cognitive & Discovery",
    subBg: "bg-[#36c5f0]/10 border-2 border-dashed border-[#36c5f0]/30",
    visualItems: [
      { label: "ABC & 123 Foundations", emoji: "🔤" },
      { label: "Hands-on Science", emoji: "🔍" },
      { label: "Imaginative Stories", emoji: "📖" },
      { label: "Problem Solving", emoji: "🧱" },
    ],
  },
  {
    // Creative Arts - Pink/Orange Theme
    bgGradient: "bg-gradient-to-br from-[#fff0f4] via-[#fff5f8] to-[#fffbf0]",
    borderColor: "border-2 border-[#e01e5a]/40 hover:border-[#e01e5a]",
    accentBg: "bg-[#e01e5a]",
    accentText: "text-[#a80f40]",
    lightBadge: "bg-[#e01e5a]/15 text-[#a80f40]",
    tiltClass: "md:-rotate-1",
    hoverRotate: 0.5,
    icon: Sparkles,
    emojiHeader: "🎨",
    pillTag: "Creative Expression",
    subBg: "bg-[#e01e5a]/10 border-2 border-dashed border-[#e01e5a]/30",
    visualItems: [
      { label: "Paint & Craft", emoji: "🎨" },
      { label: "Music & Rhythm", emoji: "🎵" },
      { label: "Sensory Play", emoji: "✨" },
      { label: "Drama & Pretend", emoji: "🎭" },
    ],
  },
  {
    // Active Play - Yellow/Orange Theme
    bgGradient: "bg-gradient-to-br from-[#fffceb] via-[#fffdf3] to-[#f4fcf8]",
    borderColor: "border-2 border-[#ecb22e]/40 hover:border-[#ecb22e]",
    accentBg: "bg-[#ecb22e]",
    accentText: "text-[#825b08]",
    lightBadge: "bg-[#ecb22e]/15 text-[#825b08]",
    tiltClass: "md:rotate-1",
    hoverRotate: -0.5,
    icon: Sun,
    emojiHeader: "🚀",
    pillTag: "Physical Motor Skills",
    subBg: "bg-[#ecb22e]/10 border-2 border-dashed border-[#ecb22e]/30",
    visualItems: [
      { label: "Motor Skill Games", emoji: "🏃" },
      { label: "Outdoor Fun", emoji: "☀️" },
      { label: "Building Tower", emoji: "🧱" },
      { label: "Active Movement", emoji: "🎈" },
    ],
  },
];

const TILTS = [-2, 2, -1, 3, -3, 1];

const ServicesCanvasBoard = ({
  note = "Nurturing Young Minds ✨",
  title = "Care & Learning",
  description = "A joyful blend of emotional growth, creative discovery, and foundational early learning.",
  items = [
    {
      title: "Social Bonds",
      description: "Nurturing gentle bonds, empathy, and friendship among children.",
      tags: ["Friendship", "Empathy", "Group Play", "Sharing"],
      href: "#contact",
      linkText: "Learn more",
    },
    {
      title: "Early Learning",
      description: "Building math and reading foundations through engaging discovery.",
      tags: ["Letters & Numbers", "Discovery", "Storytelling", "Puzzles"],
      href: "#contact",
      linkText: "Learn more",
    },
  ],
  linkText = "Learn more",
  ariaLabel,
  className,
}: ServicesCanvasBoardProps) => {
  const reduce = useReducedMotion();

  return (
    <section
      aria-label={ariaLabel ?? title ?? "Care & Learning"}
      className={cn("relative py-[var(--section-space)] text-foreground overflow-hidden", className)}
    >
      {/* Playful background decorative elements */}
      <div className="absolute inset-0 pointer-events-none opacity-40 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-10 left-10 size-40 rounded-full bg-emerald-200/40 blur-3xl" />
        <div className="absolute top-1/2 right-10 size-48 rounded-full bg-sky-200/40 blur-3xl" />
        <div className="absolute -bottom-10 left-1/3 size-40 rounded-full bg-amber-200/40 blur-3xl" />
      </div>

      <div className="relative mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="flex flex-col items-center text-center">
          {note && (
            <motion.span
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-semibold text-xs sm:text-sm tracking-wide bg-emerald-100 text-emerald-900 border border-emerald-300 shadow-sm mb-4"
            >
              <span>{note}</span>
            </motion.span>
          )}

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-[length:max(var(--text-h3),calc(var(--text-h2)*0.6))] font-bold tracking-tight text-foreground"
          >
            {title}
          </motion.h2>

          {description && (
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mt-3 max-w-2xl text-[length:var(--text-body)] text-muted-foreground leading-relaxed"
            >
              {description}
            </motion.p>
          )}
        </div>

        {/* Bento Grid Layout */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {items.map((item, index) => {
            const config = CARD_CONFIGS[index % CARD_CONFIGS.length];
            const MainIcon = config.icon;

            return (
              <motion.div
                key={`${item.title}-${index}`}
                initial={reduce ? { opacity: 1 } : { opacity: 0, y: 30 }}
                whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                whileHover={
                  reduce
                    ? {}
                    : {
                        y: -8,
                        rotate: config.hoverRotate,
                        scale: 1.01,
                        transition: { duration: 0.25, ease: "easeOut" },
                      }
                }
                className={cn(
                  "group relative flex flex-col justify-between rounded-[2rem] p-6 sm:p-8 lg:p-9 shadow-md transition-shadow hover:shadow-xl",
                  config.bgGradient,
                  config.borderColor,
                  config.tiltClass
                )}
              >
                {/* Playful Top Badge Header */}
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full font-bold text-xs uppercase tracking-wider",
                        config.lightBadge
                      )}
                    >
                      <Sparkles className="size-3.5" />
                      {config.pillTag}
                    </span>

                    {/* Emoji / Icon Sticker Circle */}
                    <div
                      aria-hidden="true"
                      className={cn(
                        "flex size-12 items-center justify-center rounded-2xl text-white shadow-[3px_3px_0px_#111212] transition-transform group-hover:scale-110 group-hover:rotate-6",
                        config.accentBg
                      )}
                    >
                      <MainIcon className="size-6 text-white" />
                    </div>
                  </div>

                  {/* Card Title & Subtitle */}
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl sm:text-3xl" role="img" aria-label="emoji">
                      {config.emojiHeader}
                    </span>
                    <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                      {item.title}
                    </h3>
                  </div>

                  {item.description && (
                    <p className="mt-3 text-base sm:text-lg leading-relaxed text-slate-700 dark:text-slate-300 font-medium">
                      {item.description}
                    </p>
                  )}

                  {/* Building Block / Sticker Tags */}
                  {item.tags && item.tags.length > 0 && (
                    <div className="mt-6">
                      <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
                        <Blocks className="size-3.5 text-amber-500" />
                        <span>Interactive Building Blocks</span>
                      </p>
                      <div className="flex flex-wrap gap-2.5 sm:gap-3">
                        {item.tags.map((tag, tagIndex) => {
                          const stickerStyle =
                            STICKER_STYLES[(tagIndex + index * 2) % STICKER_STYLES.length];
                          const iconInfo = TAG_ICONS[tag];
                          const TagIcon = iconInfo ? iconInfo.icon : Compass;
                          const tagEmoji = iconInfo ? iconInfo.emoji : "✨";
                          const tilt = TILTS[(tagIndex + index * 3) % TILTS.length];

                          return (
                            <motion.span
                              key={`${tag}-${tagIndex}`}
                              whileHover={
                                reduce
                                  ? {}
                                  : {
                                      scale: 1.08,
                                      rotate: 0,
                                      y: -3,
                                      transition: { type: "spring", stiffness: 400, damping: 15 },
                                    }
                              }
                              style={{ transform: `rotate(${tilt}deg)` }}
                              className={cn(
                                "inline-flex items-center gap-2 rounded-2xl px-3.5 py-2 text-xs sm:text-sm font-bold tracking-wide transition-all cursor-pointer select-none",
                                stickerStyle.bg,
                                stickerStyle.shadow,
                                stickerStyle.hoverColor
                              )}
                            >
                              <span className="text-base leading-none">{tagEmoji}</span>
                              <span>{tag}</span>
                              <TagIcon className="size-3.5 opacity-70" />
                            </motion.span>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Inner Visual Sub-Panel */}
                  <div className={cn("mt-6 rounded-2xl p-4 sm:p-5", config.subBg)}>
                    <div className="grid grid-cols-2 gap-2.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                      {config.visualItems.map((vItem, vIdx) => (
                        <div
                          key={vIdx}
                          className="flex items-center gap-2 bg-white/80 dark:bg-slate-900/80 rounded-xl px-3 py-2 shadow-xs"
                        >
                          <span className="text-sm">{vItem.emoji}</span>
                          <span className="truncate">{vItem.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer / Learn More Link */}
                <div className="mt-8 pt-4 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between">
                  {item.href && (
                    <a
                      href={item.href}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-bold text-xs sm:text-sm text-white transition-all shadow-[3px_3px_0px_#111212] hover:translate-x-1 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0",
                        config.accentBg
                      )}
                    >
                      <span>{item.linkText ?? linkText}</span>
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  )}

                  {/* Fun corner emoji indicator */}
                  <div className="flex items-center gap-1 text-xs font-bold text-muted-foreground">
                    <Smile className="size-4 text-amber-500" />
                    <span>Ages 1-6</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesCanvasBoard;

"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import useMenuDialog from "@/components/kit/useMenuDialog";
import PopWords from "@/components/animation/PopWords";
import { backOut } from "@/components/animation/motionUtils";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type NavItem = { text?: string; name?: string; href: string };
type Cta = { text: string; href?: string };

type NavbarTabStripProps = {
  brand?: string;
  logoSrc?: string;
  navItems?: NavItem[];
  primaryButton?: Cta;
  secondaryButton?: Cta;
  activeIndex?: number;
  menuText?: string;
  closeText?: string;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const COLOR_PALETTE = [
  { bg: "bg-[#e01e5a]", text: "text-[#e01e5a]", hoverBg: "hover:bg-[#e01e5a]/15" },
  { bg: "bg-[#36c5f0]", text: "text-[#36c5f0]", hoverBg: "hover:bg-[#36c5f0]/15" },
  { bg: "bg-[#ecb22e]", text: "text-[#d99b10]", hoverBg: "hover:bg-[#ecb22e]/20" },
  { bg: "bg-[#2fbc81]", text: "text-[#2fbc81]", hoverBg: "hover:bg-[#2fbc81]/15" },
  { bg: "bg-[#9b51e0]", text: "text-[#9b51e0]", hoverBg: "hover:bg-[#9b51e0]/15" },
  { bg: "bg-[#ff7a00]", text: "text-[#ff7a00]", hoverBg: "hover:bg-[#ff7a00]/15" },
];

const NavbarTabStrip = ({
  brand = "AMAZING CREATIONS",
  logoSrc,
  navItems = [
    { text: "Home", href: "#" },
    { text: "Services", href: "#services" },
    { text: "Locations", href: "#locations" },
    { text: "Gallery", href: "#gallery" },
    { text: "Contact", href: "#contact" },
  ],
  primaryButton = { text: "Enroll Today", href: "#contact" },
  activeIndex = 0,
  menuText = "MENU",
  closeText = "CLOSE",
  introDelay = 0.5,
  ariaLabel,
  className,
}: NavbarTabStripProps) => {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const lastY = useRef(0);
  const panelRef = useRef<HTMLDivElement>(null);
  useMenuDialog(open, panelRef, () => setOpen(false));

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (open) return;
    const diff = latest - lastY.current;
    if (latest > 120 && diff > 8) setHidden(true);
    else if (diff < -8 || latest < 60) setHidden(false);
    lastY.current = latest;
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <motion.header
        ref={panelRef}
        aria-label={ariaLabel || "Main Navigation"}
        initial={reduce ? false : { y: -80, opacity: 0 }}
        animate={{ y: hidden ? -100 : 0, opacity: 1 }}
        transition={reduce ? { duration: 0 } : { duration: 0.5, ease: [0.34, 1.9, 0.64, 1], delay: introDelay }}
        className={cn(
          "fixed inset-x-0 top-[clamp(0.75rem,2vw,1.5rem)] z-50 mx-auto w-[var(--container)] pointer-events-none flex justify-center",
          className
        )}
      >
        <div className="pointer-events-auto relative flex items-center justify-between gap-[1rem] rounded-full bg-gradient-to-r from-amber-50/95 via-rose-50/95 to-sky-50/95 border-2 border-amber-300/80 px-[clamp(1rem,2vw,1.75rem)] py-[clamp(0.5rem,1vw,0.75rem)] shadow-[0_8px_25px_rgba(236,178,46,0.25),0_0_0_3px_#36c5f0,0_0_0_6px_rgba(224,30,90,0.3)] transition-all duration-300 hover:shadow-[0_10px_30px_rgba(224,30,90,0.35),0_0_0_4px_#36c5f0,0_0_0_7px_#ecb22e]">
          {/* Brand Logo / Text */}
          <a href="#" className="flex items-center gap-[0.5rem] group">
            {logoSrc ? (
              <Media src={logoSrc} alt={brand} className="size-[2.4rem] rounded-full object-cover shadow-md border-2 border-amber-300 group-hover:rotate-12 transition-transform" />
            ) : (
              <span className="flex items-center justify-center size-8 rounded-full bg-gradient-to-tr from-[#e01e5a] via-[#ecb22e] to-[#36c5f0] text-white shadow-md group-hover:rotate-12 group-hover:scale-110 transition-transform duration-300 text-sm font-bold">
                🎈
              </span>
            )}
            <PopWords
              text={brand}
              tag="p"
              immediate
              wordColors={[
                "bg-gradient-to-r from-[#e01e5a] via-[#ff7a00] to-[#ecb22e] bg-clip-text text-transparent drop-shadow-[0_2px_4px_rgba(224,30,90,0.35)]",
                "bg-gradient-to-r from-[#2fbc81] via-[#36c5f0] to-[#9b51e0] bg-clip-text text-transparent drop-shadow-[0_2px_4px_rgba(47,188,129,0.35)]",
              ]}
              className="font-[family-name:var(--font-display,var(--font-heading))] text-[length:max(1.25rem,calc(var(--text-h3)*0.9))] leading-none uppercase font-black tracking-tight group-hover:scale-105 group-hover:-rotate-1 transition-transform duration-300"
            />
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-[clamp(0.5rem,1vw,1rem)]">
            {navItems.map((item, idx) => {
              const active = idx === activeIndex;
              const label = item.text || item.name || "";
              const color = COLOR_PALETTE[idx % COLOR_PALETTE.length];
              return (
                <a
                  key={idx}
                  href={item.href}
                  className={cn(
                    "font-[family-name:var(--font-heading)] text-[length:var(--text-body)] uppercase leading-none transition-all duration-200 px-3 py-1.5 rounded-full font-bold flex items-center gap-1.5",
                    active
                      ? `${color.bg} text-white shadow-md scale-105`
                      : `text-foreground hover:scale-105 ${color.hoverBg} ${color.text}`
                  )}
                >
                  <span className={cn("size-2 rounded-full transition-transform", active ? "bg-white animate-pulse" : color.bg)} />
                  {label}
                </a>
              );
            })}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-[0.6rem]">
            {primaryButton && (
              <a
                href={primaryButton.href ?? "#"}
                className="relative group overflow-hidden rounded-full p-[2px] font-[family-name:var(--font-heading)] transition-all duration-300 hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
              >
                <span className="relative flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#e01e5a] via-[#ecb22e] to-[#36c5f0] px-4 py-1.5 text-[length:var(--text-small)] font-extrabold uppercase text-white tracking-wider">
                  <span>✨</span>
                  <span>{primaryButton.text}</span>
                </span>
              </a>
            )}

            {/* Mobile Menu Button */}
            <button
              type="button"
              aria-expanded={open}
              aria-label={open ? closeText : menuText}
              onClick={() => setOpen(!open)}
              className="lg:hidden flex items-center justify-center size-[2.5rem] rounded-full bg-gradient-to-br from-[#e01e5a] to-[#36c5f0] text-white font-[family-name:var(--font-heading)] text-[length:var(--text-small)] font-bold uppercase shadow-md hover:scale-110 active:scale-90 transition-transform cursor-pointer"
            >
              {open ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden flex flex-col justify-center items-center p-6"
          >
            <motion.div
              initial={{ scale: 0.85, y: -20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.85, y: -20 }}
              transition={{ duration: 0.4, ease: backOut(2) }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-[var(--radius-card)] bg-gradient-to-b from-amber-50 via-white to-sky-50 p-6 text-center shadow-2xl border-4 border-[#36c5f0] flex flex-col gap-4"
            >
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl animate-bounce">🎈</span>
                <p className="font-[family-name:var(--font-display)] text-2xl uppercase font-black bg-gradient-to-r from-[#e01e5a] via-[#ff7a00] via-[#ecb22e] via-[#2fbc81] to-[#36c5f0] bg-clip-text text-transparent drop-shadow-[0_2px_4px_rgba(224,30,90,0.35)]">
                  {brand}
                </p>
                <span className="text-2xl animate-bounce">✨</span>
              </div>
              <nav className="flex flex-col gap-2">
                {navItems.map((item, idx) => {
                  const color = COLOR_PALETTE[idx % COLOR_PALETTE.length];
                  return (
                    <a
                      key={idx}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "font-[family-name:var(--font-heading)] text-lg uppercase font-bold transition-all py-2 px-4 rounded-full flex items-center justify-center gap-2",
                        color.hoverBg,
                        color.text
                      )}
                    >
                      <span className={cn("size-2.5 rounded-full", color.bg)} />
                      {item.text || item.name}
                    </a>
                  );
                })}
              </nav>

              {primaryButton && (
                <a
                  href={primaryButton.href ?? "#"}
                  onClick={() => setOpen(false)}
                  className="w-full mt-2 py-3 rounded-full bg-gradient-to-r from-[#e01e5a] via-[#ecb22e] to-[#36c5f0] text-white font-extrabold uppercase tracking-wider shadow-lg text-center"
                >
                  ✨ {primaryButton.text} ✨
                </a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavbarTabStrip;

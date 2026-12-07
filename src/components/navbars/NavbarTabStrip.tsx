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
        <div className="pointer-events-auto flex items-center justify-between gap-[1rem] rounded-full bg-card px-[clamp(1rem,2vw,1.75rem)] py-[clamp(0.5rem,1vw,0.75rem)] shadow-[0_0_0_clamp(2.5px,0.3vw,4px)_var(--title-stroke-color,var(--border))]">
          {/* Brand Logo / Text */}
          <a href="#" className="flex items-center gap-[0.6rem] group">
            {logoSrc && (
              <Media src={logoSrc} alt={brand} className="size-[2.2rem] rounded-full object-cover shadow-sm" />
            )}
            <PopWords
              text={brand}
              tag="p"
              immediate
              className="font-[family-name:var(--font-display,var(--font-heading))] text-[length:max(1.3rem,calc(var(--text-h3)*0.85))] leading-none uppercase text-primary [-webkit-text-stroke:calc(var(--title-stroke,0.067em)*2)_var(--title-stroke-color,transparent)] [paint-order:stroke_fill]"
            />
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-[clamp(1rem,2vw,1.75rem)]">
            {navItems.map((item, idx) => {
              const active = idx === activeIndex;
              const label = item.text || item.name || "";
              return (
                <a
                  key={idx}
                  href={item.href}
                  className={cn(
                    "font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] uppercase leading-none transition-transform duration-200 hover:scale-105",
                    active ? "text-primary font-bold" : "text-foreground hover:text-primary"
                  )}
                >
                  {label}
                </a>
              );
            })}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-[0.6rem]">
            {primaryButton && (
              <a href={primaryButton.href ?? "#"} className="btn-primary text-[length:var(--text-small)] px-[1.2em] py-[0.1em] min-h-[2.5rem]">
                <span className="btn-label">{primaryButton.text}</span>
              </a>
            )}

            {/* Mobile Menu Button */}
            <button
              type="button"
              aria-expanded={open}
              aria-label={open ? closeText : menuText}
              onClick={() => setOpen(!open)}
              className="lg:hidden flex items-center justify-center size-[2.5rem] rounded-full bg-secondary text-secondary-foreground font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase shadow-sm cursor-pointer"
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
              className="w-full max-w-sm rounded-[var(--radius-card)] bg-card p-6 text-center shadow-2xl border-4 border-white flex flex-col gap-4"
            >
              <p className="font-[family-name:var(--font-display)] text-2xl uppercase text-primary">{brand}</p>
              <nav className="flex flex-col gap-3">
                {navItems.map((item, idx) => (
                  <a
                    key={idx}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="font-[family-name:var(--font-heading)] text-xl uppercase text-foreground hover:text-primary transition-colors py-1"
                  >
                    {item.text || item.name}
                  </a>
                ))}
              </nav>

              {primaryButton && (
                <a
                  href={primaryButton.href ?? "#"}
                  onClick={() => setOpen(false)}
                  className="btn-primary w-full mt-2"
                >
                  <span className="btn-label">{primaryButton.text}</span>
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

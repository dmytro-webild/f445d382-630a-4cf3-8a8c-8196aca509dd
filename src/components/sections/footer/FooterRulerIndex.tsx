"use client";

import { useEffect, useRef, useState } from "react";
import { useAnimate, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import PopWords from "@/components/animation/PopWords";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FooterLink = { text: string; href?: string };
type FooterColumn = { title: string; links: FooterLink[] };

type FooterRulerIndexProps = {
  wordmark?: string;
  columns?: FooterColumn[];
  city?: string;
  timeZone?: string;
  copyright?: string;
  backToTop?: string;
  ariaLabel?: string;
  className?: string;
};

const defaultColumns: FooterColumn[] = [
  { title: "Pages", links: [{ text: "Home", href: "#" }, { text: "Work", href: "#gallery" }, { text: "Services", href: "#services" }, { text: "Contact", href: "#contact" }] },
  { title: "Social", links: [{ text: "Instagram", href: "https://www.instagram.com/ouramazingcreations/" }] },
];

const JUGGLE_ITEMS = [
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796662969793-k0jjscde.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796662969792-nlyq0ojx.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796662969791-1b831op9.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1796662969792-lahin1zl.jpg?_wi=1" },
];

const LANES = [
  { left: "15%", size: "w-[12vw] max-md:w-[22vw]" },
  { left: "38%", size: "w-[10vw] max-md:w-[18vw]" },
  { left: "62%", size: "w-[13vw] max-md:w-[24vw]" },
  { left: "84%", size: "w-[11vw] max-md:w-[20vw]" },
];

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const sleep = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

const JuggleItem = ({ item, index, active }: { item: { imageSrc: string }; index: number; active: boolean }) => {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const lane = LANES[index % LANES.length];

  useEffect(() => {
    if (!active) return;
    let alive = true;
    let current: { stop: () => void } | null = null;
    const loop = async () => {
      await sleep(index * 550 + rand(0, 400));
      while (alive && scope.current) {
        const up = rand(0.9, 1.3);
        const down = up * rand(1.15, 1.5);
        const total = up + down;
        const side = Math.random() > 0.5 ? 1 : -1;
        const x0 = side * rand(2, 7);
        const x1 = -side * rand(8, 24);
        const spin = rand(220, 600) * (Math.random() > 0.5 ? 1 : -1);
        const el = scope.current;
        const room = (el.parentElement?.clientHeight ?? 0) - el.offsetHeight * 1.25;
        const peak = Math.max(el.offsetHeight * 0.5, Math.min(window.innerHeight * rand(0.35, 0.55), room));
        const low = window.innerHeight * 0.2;
        current = animate(
          el,
          { y: [low, -peak, low], x: [`${x0}vw`, `${x1}vw`], rotate: [0, spin], scale: [0.9, 1, 1], opacity: [0, 1, 1, 0] },
          {
            duration: total,
            scale: { duration: total, times: [0, 0.18 / total, 1], ease: [0.25, 0.46, 0.45, 0.94] },
            y: { duration: total, times: [0, up / total, 1], ease: [[0.215, 0.61, 0.355, 1], [0.55, 0.055, 0.675, 0.19]] },
            x: { duration: total, ease: "easeInOut" },
            rotate: { duration: total, ease: "linear" },
            opacity: { duration: total, times: [0, 0.18 / total, 1 - 0.25 / total, 1], ease: "linear" },
          }
        );
        await current;
        if (!alive) return;
        await sleep(rand(200, 900));
      }
    };
    loop();
    return () => {
      alive = false;
      current?.stop();
    };
  }, [active, animate, index, scope]);

  return (
    <div ref={scope} aria-hidden="true" style={{ left: lane.left, opacity: 0 }} className={cn("pointer-events-none absolute bottom-0 aspect-square -translate-x-1/2", lane.size)}>
      <div className="size-full overflow-hidden rounded-full shadow-[0_0_0_0.4vw_var(--title-stroke-color)]">
        <Media src={item.imageSrc} alt="" className="size-full object-cover" decoding="async" />
      </div>
    </div>
  );
};

const RollLink = ({ text, href }: { text: string; href: string }) => (
  <a href={href} className="group block whitespace-nowrap font-[family-name:var(--font-heading)] text-[length:max(1.3rem,calc(var(--text-h3)*0.85))] leading-[1.05] uppercase text-foreground">
    <div className="relative overflow-hidden">
      <div className="transition-transform duration-300 group-hover:-translate-y-full">{text}</div>
      <div aria-hidden="true" className="absolute inset-x-0 top-full text-primary transition-transform duration-300 group-hover:-translate-y-full">
        {text}
      </div>
    </div>
  </a>
);

const formatTime = (timeZone?: string) => {
  try {
    return new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", second: "2-digit", timeZone }).format(new Date());
  } catch {
    return new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", second: "2-digit" }).format(new Date());
  }
};

const FooterRulerIndex = ({
  wordmark = "AMAZING CREATIONS",
  columns = defaultColumns,
  city = "Philadelphia",
  timeZone,
  copyright = "© 2026 Amazing Creations Child Development. All rights reserved.",
  backToTop = "Back to top",
  ariaLabel,
  className = "",
}: FooterRulerIndexProps) => {
  const ref = useRef<HTMLElement>(null);
  const markBox = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const visible = useInView(ref, { margin: "0px 0px -10% 0px" });
  const [size, setSize] = useState<number | null>(null);
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => setTime(formatTime(timeZone));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  useEffect(() => {
    const box = markBox.current;
    if (!box) return;
    const fit = () => {
      const mark = box.firstElementChild as HTMLElement | null;
      if (!mark) return;
      const current = parseFloat(getComputedStyle(mark).fontSize);
      const width = mark.scrollWidth;
      if (!width || !current) return;
      setSize(Math.min((current * box.clientWidth) / width, window.innerWidth * 0.35));
    };
    fit();
    document.fonts?.ready.then(fit);
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => observer.disconnect();
  }, [wordmark]);

  return (
    <footer
      aria-label={ariaLabel || `${wordmark} footer`}
      ref={ref}
      className={cn("relative isolate overflow-hidden pt-[var(--section-space)] text-foreground bg-background", className)}
    >
      <div className="relative z-20 mx-auto w-[var(--container)] flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-x-[calc(var(--gap)*3)] gap-y-[var(--gap)]">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-[calc(var(--gap)*2)] gap-y-[0.4em]">
            {columns.flatMap((col) => col.links).map((link, i) => (
              <RollLink key={i} text={link.text} href={link.href ?? "#"} />
            ))}
          </nav>
          {copyright && (
            <p className="font-[family-name:var(--font-heading)] text-[length:max(1.2rem,calc(var(--text-h3)*0.7))] leading-[1.05] uppercase text-muted-foreground">
              {copyright}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border/60">
          <p className="font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase text-muted-foreground">
            {city} • {time}
          </p>
          {backToTop && (
            <a href="#" className="btn-link text-[length:var(--text-small)]">
              <span>{backToTop}</span>
              <span>↑</span>
            </a>
          )}
        </div>
      </div>

      {/* Juggling photo stickers in background */}
      <div className="pointer-events-none absolute inset-0 z-[15]">
        {JUGGLE_ITEMS.map((item, i) => (
          <JuggleItem key={i} item={item} index={i} active={visible && !reduce} />
        ))}
      </div>

      {/* Massive Brand Wordmark */}
      <div ref={markBox} className="relative z-10 mx-auto mt-[6vw] w-[var(--container)] -mb-[0.2em]">
        <PopWords
          text={wordmark}
          tag="p"
          split="chars"
          overshoot={2.6}
          duration={0.75}
          margin="0px"
          className={cn(
            "mx-auto w-max whitespace-nowrap text-center font-[family-name:var(--font-display,var(--font-heading))] leading-[0.8] uppercase text-primary [-webkit-text-stroke:calc(var(--title-stroke,0em)*1)_var(--title-stroke-color,transparent)] [paint-order:stroke_fill]",
            size ? "text-[length:1em]" : "text-[length:var(--text-display)]"
          )}
        />
      </div>
    </footer>
  );
};

export default FooterRulerIndex;

"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import PopWords from "@/components/animation/PopWords";
import { backOut } from "@/components/animation/motionUtils";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type CommentItem = {
  quote: string;
  name: string;
  company?: string;
  rating?: number;
  posted?: string;
  positiveTags?: string[];
  imageSrc?: string;
  imageAlt?: string;
  count?: number;
};

type TestimonialCommentCardsProps = {
  note?: string;
  title?: string;
  description?: string;
  cardLabel?: string;
  items?: CommentItem[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: CommentItem[] = [
  { quote: "They rebuilt our brand in six weeks and every screen still feels like us.", name: "Lena Ortiz", company: "Fieldnote", count: 3 },
  { quote: "The design system they left behind saved our team months of work.", name: "Marcus Bell", company: "Harbor Pay", count: 2 },
  { quote: "Sharp thinking, fast prototypes and no ego in the room.", name: "Grace Tan", company: "Loop Health", count: 5 },
];

const TILTS = [-2.5, 2, -1.5, 2.5, -2, 1.5];

const TestimonialCommentCards = ({
  note = "kind words",
  title = "Client notes",
  description,
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: TestimonialCommentCardsProps) => {
  const reduce = useReducedMotion();
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps", duration: 30 });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const sync = useCallback(() => {
    if (!emblaApi) return;
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    sync();
    emblaApi.on("select", sync).on("reInit", sync);
    return () => {
      emblaApi.off("select", sync).off("reInit", sync);
    };
  }, [emblaApi, sync]);

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn("relative isolate overflow-x-clip bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[calc(var(--gap)*2)] md:flex-row md:items-end md:justify-between">
        <div className="flex min-w-0 flex-1 flex-col items-start">
          {note && (
            <PopWords
              text={note}
              tag="p"
              className="relative z-10 mb-[0.5em] w-fit max-w-full -rotate-[7deg] font-[family-name:var(--font-display,var(--font-heading))] text-[length:var(--text-h3)] leading-[0.9] uppercase text-accent [-webkit-text-stroke:calc(var(--title-stroke,0.067em)*3)_var(--title-stroke-color,transparent)] [paint-order:stroke_fill]"
            />
          )}
          <PopWords
            text={title}
            tag="h2"
            size="var(--text-h1)"
            className="w-full text-balance font-[family-name:var(--font-heading)] font-[var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] uppercase text-primary [-webkit-text-stroke:var(--title-stroke,0em)_var(--title-stroke-color,transparent)] [paint-order:stroke_fill] [overflow-wrap:break-word]"
          />
          {description && (
            <p className="mt-2 font-[family-name:var(--font-body)] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground font-medium">
              {description}
            </p>
          )}
        </div>
        <div className={cn("flex shrink-0 items-center gap-[0.6rem]", !canPrev && !canNext && "md:hidden")}>
          <button
            type="button"
            aria-label="Previous reviews"
            disabled={!canPrev}
            onClick={() => emblaApi?.scrollPrev()}
            className="flex size-[clamp(2.75rem,3.6vw,3.5rem)] cursor-pointer items-center justify-center rounded-[var(--radius-button)] bg-primary text-primary-foreground transition-opacity duration-300 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft className="size-[45%]" strokeWidth={2.25} />
          </button>
          <button
            type="button"
            aria-label="Next reviews"
            disabled={!canNext}
            onClick={() => emblaApi?.scrollNext()}
            className="flex size-[clamp(2.75rem,3.6vw,3.5rem)] cursor-pointer items-center justify-center rounded-[var(--radius-button)] bg-primary text-primary-foreground transition-opacity duration-300 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowRight className="size-[45%]" strokeWidth={2.25} />
          </button>
        </div>
      </div>

      <div ref={emblaRef} className="mx-auto mt-[calc(var(--gap)*3)] w-[var(--container)] cursor-grab overflow-hidden px-[0.75rem] py-[1.5rem] active:cursor-grabbing">
        <div className="-ml-[calc(var(--gap)*2.5)] flex touch-pan-y">
          {items.map((item, index) => {
            const tilt = TILTS[index % TILTS.length];
            const ratingCount = item.rating ?? 5;
            return (
              <div key={index} className="min-w-0 shrink-0 grow-0 basis-[88%] pl-[calc(var(--gap)*2.5)] sm:basis-1/2 lg:basis-1/3">
                <motion.div
                  initial={reduce ? false : { opacity: 0, scale: 0.8, rotate: tilt * 4 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: tilt }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.55, ease: backOut(2.2), delay: (index % 3) * 0.1 }}
                  className="flex h-full flex-col"
                >
                  <div className="kit-card relative flex grow flex-col p-[clamp(1.25rem,2.4vw,2.25rem)]">
                    <p aria-hidden="true" className="h-[0.5em] font-[family-name:var(--font-display,var(--font-heading))] text-[length:var(--text-h2)] leading-[0.8] text-primary">
                      &ldquo;
                    </p>
                    <p className="mt-[0.4em] font-[family-name:var(--font-body)] text-[length:var(--text-body-lg)] leading-[1.2] font-medium [overflow-wrap:break-word] text-foreground">
                      {item.quote}
                    </p>

                    <div className="mt-3 flex items-center gap-1 text-amber-400">
                      {Array.from({ length: ratingCount }).map((_, i) => (
                        <Star key={i} className="size-4 fill-amber-400 text-amber-500" />
                      ))}
                    </div>

                    {item.positiveTags && item.positiveTags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1">
                        {item.positiveTags.map((tag, tIdx) => (
                          <span key={tIdx} className="rounded-full bg-secondary/20 px-2 py-0.5 font-[family-name:var(--font-heading)] text-xs uppercase text-secondary-foreground">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <div aria-hidden="true" className="absolute top-[calc(100%-1px)] left-[14%] h-[clamp(1.25rem,2vw,1.75rem)] w-[clamp(1.5rem,2.6vw,2.25rem)] bg-[inherit] [clip-path:polygon(0_0,100%_0,0_100%)]" />
                  </div>
                  <div className="mt-[clamp(1.9rem,3vw,2.6rem)] flex min-w-0 flex-col items-start gap-[0.3em] pl-[14%]">
                    <h3 className="max-w-full font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[0.95] uppercase text-foreground [overflow-wrap:break-word]">
                      {item.name}
                    </h3>
                    {item.company && (
                      <p className="-rotate-[3deg] whitespace-nowrap rounded-[0.35em] bg-secondary px-[0.55em] pt-[0.2em] pb-[0.1em] font-[family-name:var(--font-heading)] text-[length:var(--text-small)] leading-none uppercase text-secondary-foreground">
                        {item.company}
                      </p>
                    )}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TestimonialCommentCards;

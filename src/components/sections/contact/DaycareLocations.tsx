"use client";

import { motion, useReducedMotion } from "motion/react";
import { MapPin, Clock, Phone, Instagram, Sparkles, Building2 } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import PopWords from "@/components/animation/PopWords";
import { backOut } from "@/components/animation/motionUtils";
import NudgeOnLeave from "@/components/animation/NudgeOnLeave";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type LocationItem = {
  id: string;
  name: string;
  badge: string;
  addressLine1: string;
  addressLine2: string;
  fullAddress: string;
  zipCode: string;
  mapUrl: string;
  phone: string;
  hours: string;
  tag: string;
};

const LOCATIONS: LocationItem[] = [
  {
    id: "castor",
    name: "Amazing Creations Child Development",
    badge: "Location 1",
    addressLine1: "8114 Castor Ave",
    addressLine2: "Philadelphia, PA 19152",
    fullAddress: "8114 Castor Ave, Philadelphia, PA 19152, United States",
    zipCode: "PA 19152",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=8114+Castor+Ave,+Philadelphia,+PA+19152",
    phone: "(215) 609-4499",
    hours: "Open Daily: 6:00 AM – 6:00 PM",
    tag: "Castor Ave / NE Philly",
  },
  {
    id: "ashton",
    name: "Amazing Creations 2",
    badge: "Location 2",
    addressLine1: "8962 Ashton Rd",
    addressLine2: "Philadelphia, PA 19136",
    fullAddress: "8962 Ashton Rd, Philadelphia, PA 19136, United States",
    zipCode: "PA 19136",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=8962+Ashton+Rd,+Philadelphia,+PA+19136",
    phone: "(215) 478-8599",
    hours: "Open Daily: 6:00 AM – 6:00 PM",
    tag: "Ashton Rd / NE Philly",
  },
  {
    id: "orthodox",
    name: "Amazing Creations 3",
    badge: "Location 3",
    addressLine1: "1616 Orthodox St",
    addressLine2: "Philadelphia, PA 19124",
    fullAddress: "1616 Orthodox St, Philadelphia, PA 19124, United States",
    zipCode: "PA 19124",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=1616+Orthodox+St,+Philadelphia,+PA+19124",
    phone: "(215) 535-1118",
    hours: "Open Daily: 6:00 AM – 6:00 PM",
    tag: "Orthodox St / NE Philly",
  },
];

type DaycareLocationsProps = {
  note?: string;
  title?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
};

const TILTS = [-3, 2.5, -2];

export default function DaycareLocations({
  note = "Our Philly Centers",
  title = "Three Convenient Locations",
  description = "We offer three loving, fully-equipped daycare locations in Northeast Philadelphia to serve your family.",
  ariaLabel = "Daycare Locations Section",
  className = "",
}: DaycareLocationsProps) {
  const reduce = useReducedMotion();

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

        {/* Locations Grid */}
        <div className="mt-[calc(var(--section-space)*0.6)] grid grid-cols-1 gap-[var(--gap)] md:grid-cols-3 w-full">
          {LOCATIONS.map((loc, idx) => {
            const tilt = TILTS[idx % TILTS.length];
            return (
              <motion.article
                key={loc.id}
                initial={reduce ? false : { opacity: 0, scale: 0.85, rotate: tilt * 2 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.5, ease: backOut(2.2), delay: idx * 0.1 }}
                className="h-full"
              >
                <NudgeOnLeave rotate={tilt} className="h-full">
                  <div className="kit-card flex h-full flex-col justify-between p-[clamp(1.25rem,2.5vw,2rem)]">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase text-secondary-foreground">
                          <Building2 className="size-3.5" />
                          {loc.badge}
                        </span>
                        <span className="font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase text-muted-foreground">
                          {loc.tag}
                        </span>
                      </div>

                      <h3 className="mt-4 font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[0.95] uppercase text-foreground">
                        {loc.name}
                      </h3>

                      {/* Address Box */}
                      <div className="mt-4 flex items-start gap-3 rounded-xl border border-border/70 bg-muted/40 p-3">
                        <MapPin className="mt-0.5 size-5 shrink-0 text-accent" />
                        <div className="flex flex-col">
                          <p className="font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] uppercase text-foreground">
                            {loc.addressLine1}
                          </p>
                          <p className="font-[family-name:var(--font-body)] text-[length:var(--text-body)] text-muted-foreground">
                            {loc.addressLine2}
                          </p>
                        </div>
                      </div>

                      {/* Hours & Phone Info */}
                      <div className="mt-4 space-y-1.5 font-[family-name:var(--font-body)] text-[length:var(--text-body)] text-foreground">
                        <div className="flex items-center gap-2">
                          <Clock className="size-4 text-accent" />
                          <span>{loc.hours}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="size-4 text-accent" />
                          <a href={`tel:${loc.phone.replace(/[^0-9]/g, "")}`} className="hover:underline">
                            {loc.phone}
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Get Directions Button */}
                    <div className="mt-6 pt-4 border-t border-border/60">
                      <a
                        href={loc.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary w-full text-center"
                      >
                        <span className="btn-label">Get Directions</span>
                      </a>
                    </div>
                  </div>
                </NudgeOnLeave>
              </motion.article>
            );
          })}
        </div>

        {/* Instagram Link Banner */}
        <motion.div
          initial={reduce ? false : { scale: 0.9, opacity: 0, y: 20 }}
          whileInView={{ scale: 1, opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: backOut(2) }}
          className="mt-[calc(var(--section-space)*0.5)] w-full kit-card flex flex-col items-center justify-between gap-4 p-[clamp(1.25rem,2.5vw,2rem)] sm:flex-row bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-amber-500/10"
        >
          <div className="flex items-center gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white shadow-md">
              <Instagram className="size-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <Sparkles className="size-4 text-amber-500" />
                <h4 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-none uppercase text-foreground">
                  Follow Us On Instagram
                </h4>
              </div>
              <p className="mt-1 font-[family-name:var(--font-body)] text-[length:var(--text-body)] text-muted-foreground">
                See real daily activities, colorful crafts, and happy moments @ouramazingcreations
              </p>
            </div>
          </div>

          <a
            href="https://www.instagram.com/ouramazingcreations/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary whitespace-nowrap"
          >
            Visit @ouramazingcreations
          </a>
        </motion.div>
      </div>
    </section>
  );
}

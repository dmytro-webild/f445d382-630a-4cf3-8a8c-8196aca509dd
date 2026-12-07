"use client";

import { useId, useRef } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import PopWords from "@/components/animation/PopWords";
import WaveEdge from "@/components/animation/WaveEdge";
import NudgeOnLeave from "@/components/animation/NudgeOnLeave";
import Media from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Photo = { imageSrc: string; imageAlt?: string };

type ContactFramedWindowProps = {
  title?: string;
  nameLabel?: string;
  emailLabel?: string;
  extraLabel?: string;
  messageLabel?: string;
  submitText?: string;
  successText?: string;
  caption?: string;
  chip?: string;
  images?: Photo[];
  ariaLabel?: string;
  className?: string;
};

const defaults: Photo[] = [
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1795540302974-qzyxbefs.jpg?_wi=1", imageAlt: "Children engaging in colorful cartoon learning" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3MEwysOv31t7f9Ov9oDsUF6BXKv/uploaded-1795540302975-196ctxl9.jpg?_wi=1", imageAlt: "Interactive storytime with animated characters" },
];

const ContactFramedWindow = ({
  title = "Get In Touch",
  nameLabel = "Parent Name",
  emailLabel = "Email Address",
  extraLabel = "Phone Number",
  messageLabel = "Child Details",
  submitText = "Send Message",
  successText = "Thanks, we will write back shortly!",
  caption = "Our team is here to help!",
  images = defaults,
  ariaLabel,
  className,
}: ContactFramedWindowProps) => {
  const formRef = useRef<HTMLFormElement>(null);
  const form = useSiteForm(() => {
    formRef.current?.reset();
  });
  const uid = useId();
  const coverImage = images[0] ?? defaults[0];

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn(
        "relative isolate z-[1] overflow-x-clip bg-deep text-deep-foreground py-[var(--section-space)] [--wave-h:clamp(4rem,12vw,12rem)]",
        className
      )}
    >
      <WaveEdge side="top" inside color="var(--background)" />
      <WaveEdge side="bottom" className="text-deep" />

      <div className="relative mx-auto w-[var(--container)] py-[clamp(1rem,3vw,3rem)]">
        <PopWords
          text={title}
          tag="h2"
          size="var(--text-h2)"
          className="w-full text-balance font-[family-name:var(--font-heading)] font-[var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] uppercase text-deep-foreground [overflow-wrap:break-word]"
        />

        <div className="mt-[calc(var(--section-space)*0.5)] grid grid-cols-1 items-stretch gap-[calc(var(--gap)*3)] md:grid-cols-2">
          {/* Form */}
          <form ref={formRef} onSubmit={form.onSubmit} className="flex min-w-0 flex-col gap-[clamp(1.25rem,2vw,2rem)]">
            {form.honeypot}
            
            <div className="flex flex-col">
              <label htmlFor={`${uid}-name`} className="sr-only">{nameLabel}</label>
              <input
                id={`${uid}-name`}
                name="name"
                required
                autoComplete="name"
                placeholder={nameLabel}
                className="w-full min-w-0 border-b-[2px] border-deep-foreground/30 bg-transparent py-[0.6em] font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] leading-[1.2] uppercase text-deep-foreground outline-none transition-colors duration-300 placeholder:text-deep-foreground/60 focus:border-secondary"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor={`${uid}-email`} className="sr-only">{emailLabel}</label>
              <input
                id={`${uid}-email`}
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder={emailLabel}
                className="w-full min-w-0 border-b-[2px] border-deep-foreground/30 bg-transparent py-[0.6em] font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] leading-[1.2] uppercase text-deep-foreground outline-none transition-colors duration-300 placeholder:text-deep-foreground/60 focus:border-secondary"
              />
            </div>

            {extraLabel && (
              <div className="flex flex-col">
                <label htmlFor={`${uid}-extra`} className="sr-only">{extraLabel}</label>
                <input
                  id={`${uid}-extra`}
                  name="extra"
                  placeholder={extraLabel}
                  className="w-full min-w-0 border-b-[2px] border-deep-foreground/30 bg-transparent py-[0.6em] font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] leading-[1.2] uppercase text-deep-foreground outline-none transition-colors duration-300 placeholder:text-deep-foreground/60 focus:border-secondary"
                />
              </div>
            )}

            <div className="flex flex-col">
              <label htmlFor={`${uid}-message`} className="sr-only">{messageLabel}</label>
              <textarea
                id={`${uid}-message`}
                name="message"
                required
                rows={4}
                placeholder={messageLabel}
                className="w-full min-w-0 resize-none border-b-[2px] border-deep-foreground/30 bg-transparent py-[0.6em] font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] leading-[1.2] uppercase text-deep-foreground outline-none transition-colors duration-300 placeholder:text-deep-foreground/60 focus:border-secondary"
              />
            </div>

            <button
              type="submit"
              disabled={form.sent || form.sending}
              className="btn-primary mt-[0.5rem] w-full cursor-pointer bg-secondary text-secondary-foreground"
            >
              <span className="btn-label">
                {form.sent ? successText : form.sending ? "Sending..." : form.failed ? "Error, try again" : submitText}
              </span>
            </button>
            {form.sent && <p role="status" className="font-[family-name:var(--font-body)] text-sm text-emerald-400">{successText}</p>}
          </form>

          {/* Image & Sticker */}
          <div className="relative min-w-0 flex flex-col justify-center">
            <NudgeOnLeave
              rotate={3}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-image)] shadow-[0_0_0_clamp(3px,0.3vw,5px)_var(--title-stroke-color)]"
            >
              <Media
                src={coverImage.imageSrc}
                alt={coverImage.imageAlt || ""}
                loading="lazy"
                decoding="async"
                className="size-full object-cover"
              />
            </NudgeOnLeave>

            {caption && (
              <p className="mt-4 text-center font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] uppercase text-deep-foreground/80">
                {caption}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactFramedWindow;

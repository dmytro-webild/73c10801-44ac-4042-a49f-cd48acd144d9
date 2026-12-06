import { useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type Button = { text: string; href: string };
export type HeroImage = { imageSrc: string; imageAlt?: string };
export type Badge = { label?: string; text: string; href?: string };

export type ScalingMediaScrollProps = {
  badge?: Badge;
  title?: string;
  titleMuted?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  images?: HeroImage[];
  scrollPerItem?: number;
  perspective?: number;
  stagger?: number;
  hint?: string;
  ariaLabel?: string;
  className?: string;
};

const SCALE_START = 0.35;
const SCALE_END = 1.6;
const OFFSET_START = 0.3;
const OFFSET_END = 1.2;
const GOLDEN_ANGLE = 2.399963;
const SEED = 20251124;

const seeded = (seed: number) => {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const anglesFor = (count: number) => {
  const rand = seeded(SEED);
  const offset = rand() * Math.PI * 2;
  return Array.from({ length: count }, (_, i) => offset + i * GOLDEN_ANGLE + (rand() - 0.5) * 0.6);
};

export default function ScalingMediaScroll({
  badge,
  title = "Precise nail art and manicures in Federal Way",
  titleMuted,
  description = "Visit XO Nail Studio for quality manicures, spa pedicures, and custom nail art in Federal Way.",
  primaryButton = { text: "View services", href: "#contact" },
  secondaryButton = { text: "Call studio", href: "tel:2539461969" },
  images = [],
  scrollPerItem = 45,
  perspective = 0,
  stagger = 0.28,
  hint = "Scroll to explore our nail art gallery",
  ariaLabel,
  className,
}: ScalingMediaScrollProps) {
  const rootRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);

  const list = images.length > 0 ? images : [
    { imageSrc: "https://img.b2bpic.net/free-photo/nail-art-professional-working-client-nails_23-2149265951.jpg", imageAlt: "professional applying nail art" },
    { imageSrc: "https://img.b2bpic.net/free-photo/close-up-beauty-nail-art_23-2149249982.jpg", imageAlt: "hand with blue nail polish" },
    { imageSrc: "https://img.b2bpic.net/free-photo/flat-lay-nails-care-elements-arrangement-with-copy-space_23-2148697092.jpg", imageAlt: "professional nail art tools on marble" },
    { imageSrc: "https://img.b2bpic.net/free-photo/vertical-shot-nail-polish-brushes-against-white-wall_181624-39570.jpg", imageAlt: "three nail polish brushes standing upright" },
    { imageSrc: "https://img.b2bpic.net/free-photo/nail-care-accessory-tools-top-view_23-2148766622.jpg", imageAlt: "professional manicure tools on white surface" },
    { imageSrc: "https://img.b2bpic.net/free-photo/still-life-tools-nail-art_23-2150321268.jpg", imageAlt: "nail care products in blue bag" },
  ];

  const screens = Math.max(2.5, 1 + (list.length * scrollPerItem) / 100);

  useGSAP(
    () => {
      const root = rootRef.current;
      const sticky = stickyRef.current;
      if (!root || !sticky) return;
      const els = gsap.utils.toArray<HTMLElement>("[data-scaling-item]", root);
      const angles = anglesFor(els.length);
      const ps = perspective > 0 ? 1 : 0;
      const clamp = (min: number, max: number, v: number) => Math.min(max, Math.max(min, v));

      const build = (tl: gsap.core.Timeline) => {
        els.forEach((el, i) => {
          const dx = Math.cos(angles[i]);
          const dy = Math.sin(angles[i]);
          const W = () => sticky.clientWidth;
          const H = () => sticky.clientHeight;
          const position = i * stagger;
          tl.fromTo(
            el,
            {
              xPercent: -50,
              yPercent: -50,
              x: () => dx * W() * (OFFSET_START * 0.5 + (1 - SCALE_START) * 0.3),
              y: () => dy * H() * (OFFSET_START * 0.5 + (1 - SCALE_START) * 0.3),
              scale: SCALE_START,
              z: -120 * ps,
              rotationX: () => clamp(-10, 10, -dy * H() * 0.005) * ps,
              rotationY: () => clamp(-12, 12, dx * W() * 0.005) * ps,
              transformOrigin: () => `${el.offsetWidth / 2 - dx * W() * 0.3}px ${el.offsetHeight / 2 - dy * H() * 0.3}px`,
            },
            {
              x: () => dx * W() * (OFFSET_END * 0.5 + (1 - SCALE_END) * 0.3),
              y: () => dy * H() * (OFFSET_END * 0.5 + (1 - SCALE_END) * 0.3),
              scale: SCALE_END,
              z: 80 * ps,
              rotationX: 0,
              rotationY: 0,
              duration: 1,
            },
            position,
          );
          tl.fromTo(el, { autoAlpha: 0, filter: "blur(0.5em)" }, { autoAlpha: 1, filter: "blur(0em)", duration: 0.25 }, position);
          tl.to(el, { autoAlpha: 0, filter: "blur(0.5em)", duration: 0.25 }, position + 0.75);
        });
      };

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
        build(tl);
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });
        build(tl);
        tl.progress(Math.min(1, 0.95 / tl.duration()));
      });
    },
    { scope: rootRef, dependencies: [list.length, perspective, stagger] },
  );

  return (
    <section
      ref={rootRef}
      aria-label={ariaLabel ?? title}
      style={{ "--scaling-media-h": `${screens * 100}svh` } as CSSProperties}
      className={cn("relative h-[var(--scaling-media-h)] w-full motion-reduce:h-svh", className)}
    >
      <div ref={stickyRef} className="sticky top-0 flex h-svh w-full items-center justify-center overflow-hidden">
        {/* Tunnel Media Background Layer */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <div
            className="relative h-full w-full"
            style={{ perspective: perspective > 0 ? `${perspective}em` : "none" }}
          >
            {list.map((item, i) => (
              <div
                key={`${item.imageSrc}-${i}`}
                data-scaling-item
                className="invisible absolute left-1/2 top-1/2 aspect-square w-[34vw] overflow-hidden rounded-[var(--radius-image)] border border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[color-mix(in_srgb,var(--card)_80%,transparent)] shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--foreground)_8%,transparent),0_12px_32px_rgba(0,0,0,0.12)] opacity-0 md:w-[clamp(11em,20vw,20em)]"
              >
                <img
                  src={item.imageSrc}
                  alt={item.imageAlt ?? "Nail art and manicure design"}
                  loading={i < 4 ? "eager" : "lazy"}
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Foreground Content */}
        <div className="relative z-10 mx-auto flex w-[min(var(--container),42rem)] flex-col items-center px-4 pt-20 pb-12 text-center md:pt-24">
          {badge?.text && (
            <a
              href={badge.href ?? "#"}
              className="flex max-w-full items-center gap-2 rounded-full bg-[color-mix(in_srgb,var(--background)_80%,transparent)] py-1.5 pl-1.5 pr-3 shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--foreground)_10%,transparent)] backdrop-blur-md transition-transform duration-300 hover:scale-[1.02]"
            >
              {badge.label && (
                <div className="kit-chip shrink-0 rounded-full px-2 py-0.5">
                  <p className="font-mono text-[length:var(--text-label)] uppercase leading-tight tracking-[var(--label-tracking)]">
                    {badge.label}
                  </p>
                </div>
              )}
              <p className="min-w-0 truncate text-[length:var(--text-small)] leading-tight text-foreground/90">
                {badge.text}
              </p>
              <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-3.5 shrink-0 text-foreground/80" />
            </a>
          )}

          <h1 className="mt-5 w-full font-[family-name:var(--font-heading)] text-[length:var(--text-display)] font-medium leading-[1.08] tracking-[var(--heading-tracking)] text-foreground">
            {title}
            {titleMuted && <span className="ml-2 opacity-60">{titleMuted}</span>}
          </h1>

          {description && (
            <p className="mt-5 max-w-[36rem] text-balance font-sans text-[length:var(--text-body-lg)] leading-relaxed text-foreground/85">
              {description}
            </p>
          )}

          {(primaryButton || secondaryButton) && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {primaryButton && (
                <a
                  href={primaryButton.href}
                  className="btn-primary inline-flex h-11 items-center px-5 rounded-[var(--radius-button)] text-[length:var(--text-small)]"
                >
                  {primaryButton.text}
                </a>
              )}
              {secondaryButton && (
                <a
                  href={secondaryButton.href}
                  className="btn-secondary inline-flex h-11 items-center px-5 rounded-[var(--radius-button)] text-[length:var(--text-small)]"
                >
                  {secondaryButton.text}
                </a>
              )}
            </div>
          )}
        </div>

        {/* Scroll Hint */}
        {hint && (
          <div className="pointer-events-none absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[color-mix(in_srgb,var(--background)_75%,transparent)] px-3.5 py-1.5 text-[0.8125rem] text-muted-foreground shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--foreground)_10%,transparent)] backdrop-blur-sm">
            <span>{hint}</span>
            <ChevronDown className="size-3.5 animate-bounce text-foreground/70" />
          </div>
        )}
      </div>
    </section>
  );
}

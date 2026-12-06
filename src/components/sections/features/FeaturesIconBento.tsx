import { Clock, LayoutTemplate, Plug, ShieldCheck, TrendingUp, Users, type LucideIcon } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import UiPanel, { type UiPanelConfig } from "@/components/kit/UiPanel";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Feature = { icon?: LucideIcon; title: string; description?: string };
type Button = { text: string; href: string };

type FeaturesIconBentoProps = {
  tag?: string;
  title?: string;
  titleMuted?: string;
  description?: string;
  items?: Feature[];
  imageSrc?: string;
  imageAlt?: string;
  panel?: UiPanelConfig;
  statement?: string;
  primaryButton?: Button;
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: Feature[] = [
  { icon: LayoutTemplate, title: "No code to learn", description: "Describe the work in plain words. We build the flow around it." },
  { icon: Clock, title: "Runs around the clock", description: "Nights, weekends and holidays, the work keeps moving." },
  { icon: Plug, title: "Connects everything", description: "The tools you already pay for, finally talking to each other." },
  { icon: Users, title: "Shared with the team", description: "Everyone sees what runs, who owns it and what it did." },
  { icon: TrendingUp, title: "Full visibility", description: "Every run logged, every error caught and explained." },
  { icon: ShieldCheck, title: "Safe by default", description: "Access by role, data kept in the EU, nothing stored twice." },
];

const FeaturesIconBento = ({
  tag = "Built for teams",
  title = "Everything your team",
  titleMuted = "needs to hand off.",
  description,
  items = DEFAULT_ITEMS,
  imageSrc = "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/team-3.webp",
  imageAlt = "Man smiling while working on a laptop",
  panel,
  statement = "Your whole team. One system.",
  primaryButton = { text: "Book a call", href: "#contact" },
  ariaLabel,
  className,
}: FeaturesIconBentoProps) => (
  <section aria-label={ariaLabel ?? tag ?? title} className={cn("relative py-[var(--section-space)]", className)}>
    <div className="mx-auto w-[var(--container)]">
      <div className="flex flex-col gap-4">
        {tag && (
          <div className="flex items-center gap-2">
            <div aria-hidden="true" className="h-1.5 w-3 rounded-full bg-accent" />
            <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent">{tag}</p>
          </div>
        )}
        <TwoToneSweepTitle title={title} muted={titleMuted} className="text-[length:var(--text-h1)] font-medium leading-[1.08] tracking-[var(--heading-tracking)]" />
        {description && <p className="max-w-[34rem] text-balance text-[length:var(--text-body-lg)] text-muted-foreground">{description}</p>}
      </div>

      <div className="mt-[clamp(2.5rem,4vw,4rem)] grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-2">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <AppearOnScroll key={i} variant="fade" delay={i * 0.08} className="h-full">
                <article className="kit-card flex h-full min-h-[12rem] flex-col gap-4 p-6">
                  {Icon && (
                    <div className="kit-card flex size-10 shrink-0 items-center justify-center rounded-[0.625rem]">
                      <Icon aria-hidden="true" strokeWidth={1.5} className="size-4 text-accent" />
                    </div>
                  )}
                  <div className="mt-auto flex flex-col gap-2">
                    <h3 className="text-balance text-[length:var(--text-h3)] font-medium leading-tight text-foreground">{item.title}</h3>
                    {item.description && <p className="text-balance text-[length:var(--text-body)] leading-relaxed text-muted-foreground">{item.description}</p>}
                  </div>
                </article>
              </AppearOnScroll>
            );
          })}
        </div>

        <AppearOnScroll variant="fade" delay={0.16} className="h-full">
          <article className="kit-card flex h-full flex-col gap-8 p-6">
            {imageSrc ? (
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius)] lg:aspect-auto lg:min-h-[14rem] lg:flex-1">
                <Media src={imageSrc} alt={imageAlt ?? ""} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
              </div>
            ) : (
              panel && <UiPanel panel={panel} />
            )}
            <div className="mt-auto flex flex-col gap-6">
              {statement && <h3 className="text-balance text-[length:var(--text-h2)] font-medium leading-[1.12] tracking-[var(--heading-tracking)] text-foreground">{statement}</h3>}
              {primaryButton && (
                <a href={primaryButton.href} className="btn-primary inline-flex h-11 w-full items-center px-4 rounded-[var(--radius-button)] text-[length:var(--text-small)]">
                  {primaryButton.text}
                </a>
              )}
            </div>
          </article>
        </AppearOnScroll>
      </div>
    </div>
  </section>
);

export default FeaturesIconBento;

import ScalingMediaScroll from "@/components/showcase/ScalingMediaScroll";

type Button = { text: string; href: string };
type HeroImage = { imageSrc: string; imageAlt?: string };
type Badge = { label?: string; text: string; href?: string };

type HeroBadgeCenteredProps = {
  badge?: Badge;
  title?: string;
  titleMuted?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  images?: HeroImage[];
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_IMAGES: HeroImage[] = [
  {
    imageSrc: "https://img.b2bpic.net/free-photo/nail-art-professional-working-client-nails_23-2149265951.jpg?_wi=1",
    imageAlt: "professional applying nail art"
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/close-up-beauty-nail-art_23-2149249982.jpg?_wi=1",
    imageAlt: "hand with blue nail polish"
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/flat-lay-nails-care-elements-arrangement-with-copy-space_23-2148697092.jpg?_wi=1",
    imageAlt: "professional nail art tools on marble"
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/vertical-shot-nail-polish-brushes-against-white-wall_181624-39570.jpg?_wi=1",
    imageAlt: "three nail polish brushes standing upright"
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/nail-care-accessory-tools-top-view_23-2148766622.jpg?_wi=1",
    imageAlt: "professional manicure tools on white surface"
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/still-life-tools-nail-art_23-2150321268.jpg?_wi=1",
    imageAlt: "nail care products in blue bag"
  }
];

export default function HeroBadgeCentered({
  badge = { label: "Studio", text: "Federal Way premier nail care salon", href: "#contact" },
  title = "Precise nail art and manicures in Federal Way",
  titleMuted,
  description = "Visit XO Nail Studio for quality manicures, spa pedicures, and custom nail art in Federal Way.",
  primaryButton = { text: "View services", href: "#contact" },
  secondaryButton = { text: "Call studio", href: "tel:2539461969" },
  images = DEFAULT_IMAGES,
  ariaLabel,
  className,
}: HeroBadgeCenteredProps) {
  return (
    <ScalingMediaScroll
      badge={badge}
      title={title}
      titleMuted={titleMuted}
      description={description}
      primaryButton={primaryButton}
      secondaryButton={secondaryButton}
      images={images}
      ariaLabel={ariaLabel}
      className={className}
    />
  );
}

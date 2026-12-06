import HeroBadgeCentered from "@/components/sections/hero/HeroBadgeCentered";
import GalleryGlassScroll from "@/components/sections/gallery/GalleryGlassScroll";
import TeamHairlineCards from "@/components/sections/team/TeamHairlineCards";
import FeaturesIconBento from "@/components/sections/features/FeaturesIconBento";
import PricingHairlineCards from "@/components/sections/pricing/PricingHairlineCards";
import TestimonialLogoCarousel from "@/components/sections/testimonial/TestimonialLogoCarousel";
import FaqCardGrid from "@/components/sections/faq/FaqCardGrid";
import ContactFormGlassPhoto from "@/components/sections/contact/ContactFormGlassPhoto";
import StrandField from "@/components/kit/StrandField";
import LoaderStrandRing from "@/components/loaders/LoaderStrandRing";
import { Droplets, Eye, Heart, Palette, Scissors, ShieldCheck, Smile, Sparkle, Sparkles, Star } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <StrandField

      />

      <LoaderStrandRing
        brand="XO Nail Studio"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroBadgeCentered" data-webild-section-id="HeroBadgeCentered-1" data-section="hero">
        <HeroBadgeCentered
          introDelay={1.4}
          badge={{
            label: "Studio",
            text: "Federal Way premier nail care salon",
            href: "#contact"
          }}
          title="Precise nail art and manicures in Federal Way"
          description="Visit XO Nail Studio for quality manicures, spa pedicures, and custom nail art in Federal Way."
          primaryButton={{
            text: "View services",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Call studio",
            href: "tel:2539461969"
          }}
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/nail-art-professional-working-client-nails_23-2149265951.jpg?_wi=2",
              imageAlt: "professional applying nail art"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-beauty-nail-art_23-2149249982.jpg?_wi=2",
              imageAlt: "hand with blue nail polish"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/flat-lay-nails-care-elements-arrangement-with-copy-space_23-2148697092.jpg?_wi=2",
              imageAlt: "professional nail art tools on marble"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/vertical-shot-nail-polish-brushes-against-white-wall_181624-39570.jpg?_wi=2",
              imageAlt: "three nail polish brushes standing upright"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/nail-care-accessory-tools-top-view_23-2148766622.jpg?_wi=2",
              imageAlt: "professional manicure tools on white surface"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-tools-nail-art_23-2150321268.jpg?_wi=2",
              imageAlt: "nail care products in blue bag"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/nail-art-professional-working-client-nails_23-2149265949.jpg?_wi=1",
              imageAlt: "Nail art professional working on client nails"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/female-hands-with-christmas-new-year-nail-design-nude-beige-nail-polish-manicure_343596-4509.jpg?_wi=1",
              imageAlt: "Female hands with nail polish manicure"
            }
          ]}
        />
      </div>

      <div id="product" data-webild-section="GalleryGlassScroll" data-webild-section-id="GalleryGlassScroll-1" data-section="product" data-scene>
        <GalleryGlassScroll
          tag="Nail Gallery"
          title="Precision nail artistry"
          titleMuted="tailored for you."
          items={[
            {
              icon: Sparkles,
              title: "Custom Nail Art",
              description: "Detailed hand-painted designs, cat eye finishes, and intricate accents created by expert technicians.",
              imageSrc: "https://img.b2bpic.net/free-photo/nail-art-professional-working-client-nails_23-2149265949.jpg?_wi=2",
              imageAlt: "Nail art professional working on client nails"
            },
            {
              icon: ShieldCheck,
              title: "Builder Gel Manicures",
              description: "Durable builder gel overlays that reinforce natural nails while maintaining a smooth appearance.",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-nails-salon-receiving-manicure-with-nail-file_1139-1702.jpg",
              imageAlt: "Woman in a nails salon receiving a manicure with nail file"
            },
            {
              icon: Heart,
              title: "Classic French Tips",
              description: "Crisp white tips and soft nude bases tailored for timeless everyday elegance.",
              imageSrc: "https://img.b2bpic.net/free-photo/female-hands-with-christmas-new-year-nail-design-nude-beige-nail-polish-manicure_343596-4509.jpg?_wi=2",
              imageAlt: "Female hands with Christmas new year nail design. Nude beige nail polish manicure"
            },
            {
              icon: Sparkle,
              title: "Pedicure & Care",
              description: "Relaxing foot soaking, gentle cuticle trimming, and smooth polished toe finishes.",
              imageSrc: "https://img.b2bpic.net/free-photo/cute-mother-daughter-home-pajamas_1157-22740.jpg",
              imageAlt: "Cute mother and daughter at home in a pajamas"
            },
            {
              icon: Droplets,
              title: "Cuticle Care & Hydration",
              description: "Thorough cuticle cleaning and moisturizing treatments that keep hands clean and healthy.",
              imageSrc: "https://img.b2bpic.net/free-photo/hand-using-cuticle-tool-manicure-close-up_23-2149171296.jpg",
              imageAlt: "Hand using cuticle tool for manicure close up"
            }
          ]}
        />
      </div>

      <div id="team" data-webild-section="TeamHairlineCards" data-webild-section-id="TeamHairlineCards-1" data-section="team">
        <TeamHairlineCards
          tag="Our Technicians"
          title="Master artists"
          titleMuted="behind every set."
          items={[
            {
              name: "Yen Tran",
              role: "Master Nail Artist",
              status: "Lead Tech",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-young-female-manicure-pink-t-shirt-with-black-gloves-black-mask-using-spray-blue_140725-24249.jpg"
            },
            {
              name: "Hannah Carter",
              role: "Builder Gel Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-very-happy-amused-woman-has-dark-skin-raises-hands-shows-sport-gloves-wears-glittering-purple-jumper-laughs-positively-hears-something-hilarious-models-pastel-rosy-wall_273609-37754.jpg"
            },
            {
              name: "Luke Turner",
              role: "Nail Art Technician",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-client-worker-wearing-masks-nail-salon_23-2148694577.jpg"
            },
            {
              name: "Molly Murphy",
              role: "Pedicure Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-young-female-manicure-pink-t-shirt-with-black-gloves-black-mask-doing-manicure-blue_140725-24222.jpg"
            },
            {
              name: "Ryan Ramirez",
              role: "Salon Manager",
              status: "Federal Way",
              imageSrc: "https://img.b2bpic.net/free-photo/hairdresser-getting-ready-client_23-2149319756.jpg"
            },
            {
              name: "Grace Barnes",
              role: "Custom Design Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-pretty-smiling-woman-posing-isolated_1153-3785.jpg"
            }
          ]}
        />
      </div>

      <div id="features" data-webild-section="FeaturesIconBento" data-webild-section-id="FeaturesIconBento-1" data-section="features">
        <FeaturesIconBento
          tag="Treatments"
          title="Focused care for"
          titleMuted="hands and feet."
          items={[
            {
              icon: Sparkles,
              title: "Builder Gel Manicure",
              description: "Adds natural strength and smooth shaping under high-shine gel polish."
            },
            {
              icon: Heart,
              title: "Spa Pedicure",
              description: "Relaxing foot soak, heel smoothing, gentle massage, and fresh polish."
            },
            {
              icon: Eye,
              title: "Cat Eye Polish",
              description: "Deep red tones and multidimensional magnetic shimmer effects."
            },
            {
              icon: Scissors,
              title: "Detailed Cuticle Care",
              description: "Precision cuticle cleaning and trimming for clean, smooth polish application."
            },
            {
              icon: ShieldCheck,
              title: "Ingrown Nail Relief",
              description: "Gentle pedicure relief and care for uncomfortable or tight toenails."
            },
            {
              icon: Palette,
              title: "Classic French Tips",
              description: "Crisp, thin line work in traditional white or modern colors."
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/top-view-man-getting-pedicure_23-2149975509.jpg"
          imageAlt="nail technician working on client foot"
          statement="Precision nail art in Federal Way."
          primaryButton={{
            text: "View pricing",
            href: "#pricing"
          }}
        />
      </div>

      <div id="pricing" data-webild-section="PricingHairlineCards" data-webild-section-id="PricingHairlineCards-1" data-section="pricing">
        <PricingHairlineCards
          tag="Pricing"
          title="Fair rates,"
          titleMuted="for detailed work."
          primaryButton={{
            text: "Call to book",
            href: "tel:2539461969"
          }}
          items={[
            {
              title: "Essential",
              price: "$30",
              unit: "per service",
              description: "Essential care with cuticle cleaning, shaping, and classic polish.",
              features: [
                "Cuticle cleaning",
                "Nail shaping",
                "Classic or regular polish"
              ]
            },
            {
              title: "Deluxe",
              price: "$55",
              unit: "per service",
              description: "Relaxing foot soak, exfoliating massage, and gel polish treatment.",
              features: [
                "Relaxing foot soak",
                "Exfoliating foot massage",
                "Long-lasting gel polish"
              ]
            },
            {
              title: "Elite",
              price: "$85",
              unit: "per service",
              description: "Full builder gel set with custom nail art and hand massage.",
              features: [
                "Full builder gel set",
                "Custom nail art or cat eye",
                "Deep hand massage"
              ]
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialLogoCarousel" data-webild-section-id="TestimonialLogoCarousel-1" data-section="testimonial">
        <TestimonialLogoCarousel
          tag="Reviews"
          title="What our guests say"
          titleMuted="in Federal Way."
          secondaryButton={{
            text: "Contact studio",
            href: "#contact"
          }}
          testimonials={[
            {
              quote: "I came back in to get my nails fixed and they look beautiful. For a business to be this receptive and helpful is rare.",
              name: "Desiree Samaniego",
              role: "Federal Way resident",
              company: "Federal Way",
              icon: Heart
            },
            {
              quote: "Yen did an amazing job! I asked for a builder gel manicure and deep red cat eye. She had the perfect color combination.",
              name: "Alejandra Mateo",
              role: "Studio guest",
              company: "Gel Polish",
              icon: Sparkles
            },
            {
              quote: "My friends & I came to get our nails done before vacation. Our techs followed inspiration pictures perfectly. Clean and bright shop!",
              name: "Liz S",
              role: "Vacation guest",
              company: "Group Visit",
              icon: Star
            },
            {
              quote: "Nice place, great service, and very fair price. I've received so many compliments on my custom gel sets from here.",
              name: "Hannah Carter",
              role: "Regular visitor",
              company: "Nail Care",
              icon: Smile
            }
          ]}
          labels={{
            previous: "Previous",
            next: "Next"
          }}
        />
      </div>

      <div id="faq" data-webild-section="FaqCardGrid" data-webild-section-id="FaqCardGrid-1" data-section="faq">
        <FaqCardGrid
          tag="FAQ"
          title="Before your appointment"
          titleMuted="What to know"
          items={[
            {
              title: "Do I need to call before coming in?",
              description: "Walk-ins are welcome, but calling ahead at (253) 946-1969 helps us set aside dedicated time for your service."
            },
            {
              title: "Where is the studio located?",
              description: "We are located at 32225 Pacific Hwy S Ste 205 in Federal Way, WA, on Floor 1 near Bricks & Minifigs."
            },
            {
              title: "Can I bring inspiration photos for nail art?",
              description: "Yes. Our technicians match inspiration photos for French tips, cat eye gels, and custom patterns closely."
            },
            {
              title: "What if I need an adjustment on my nails?",
              description: "Call us right away at (253) 946-1969. We are happy to schedule a quick visit to adjust or touch up your nails so you love the final look."
            },
            {
              title: "What are your opening hours?",
              description: "XO Nail Studio is open daily until 6:00 PM for manicures, pedicures, and custom nail art services."
            },
            {
              title: "How do you maintain salon hygiene?",
              description: "We rigorously sanitize all tools between clients and maintain a bright, clean, and relaxing environment."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactFormGlassPhoto" data-webild-section-id="ContactFormGlassPhoto-1" data-section="contact">
        <ContactFormGlassPhoto
          title="Schedule your appointment,"
          titleMuted="or visit our Federal Way salon."
          labels={{
            firstName: "First name",
            lastName: "Last name",
            email: "Email address",
            company: "Service desired",
            message: "Preferred date and time"
          }}
          placeholders={{
            firstName: "Hannah",
            lastName: "Carter",
            email: "hello@xonailstudio.com",
            company: "Builder gel manicure",
            message: "Let us know your preferred day and time."
          }}
          primaryButton={{
            text: "Send message"
          }}
          note="Call (253) 946-1969 or send a message to reserve your spot."
          successText="Thank you! We will confirm your appointment shortly."
          imageSrc="https://img.b2bpic.net/free-photo/nail-art-professional-working-client-nails_23-2149265928.jpg"
          imageAlt="Nail art professional working on client nails"
          sendingText="Sending..."
          errorText="Not sent, please try again"
        />
      </div>
    </>
  );
}

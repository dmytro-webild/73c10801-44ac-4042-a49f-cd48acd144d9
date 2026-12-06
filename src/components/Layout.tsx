import { Outlet } from "react-router-dom";
import NavbarHairline from "@/components/navbars/NavbarHairline";
import FooterQuietColumns from "@/components/sections/footer/FooterQuietColumns";
import { Sparkles } from "lucide-react";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHairline
          brand="XO Nail Studio"
          logoIcon={Sparkles}
          navItems={[
            {
              name: "Services",
              href: "#features"
            },
            {
              name: "Gallery",
              href: "#product"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Visit Studio",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="glass" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterQuietColumns
          brand="XO Nail Studio"
          brandIcon={Sparkles}
          description="Expert manicures, pedicures, builder gel, and custom nail art in a clean and welcoming Federal Way salon."
          columns={[
            {
              title: "Navigation",
              items: [
                {
                  label: "Services & Care",
                  href: "#features"
                },
                {
                  label: "Pricing Packages",
                  href: "#pricing"
                },
                {
                  label: "Nail Gallery",
                  href: "#product"
                },
                {
                  label: "Client Reviews",
                  href: "#testimonial"
                }
              ]
            },
            {
              title: "Contact",
              items: [
                {
                  label: "32225 Pacific Hwy S Ste 205, Federal Way, WA 98003",
                  href: "#contact"
                },
                {
                  label: "(253) 946-1969",
                  href: "tel:2539461969"
                },
                {
                  label: "hello@xonailstudio.com",
                  href: "mailto:hello@xonailstudio.com"
                }
              ]
            },
            {
              title: "Studio Info",
              items: [
                {
                  label: "Open daily until 6:00 PM",
                  href: "#contact"
                },
                {
                  label: "Our Team",
                  href: "#team"
                },
                {
                  label: "Frequently Asked Questions",
                  href: "#faq"
                }
              ]
            }
          ]}
          copyright="© 2026 XO Nail Studio. All rights reserved."
        />
      </footer>
    </div>
  );
}

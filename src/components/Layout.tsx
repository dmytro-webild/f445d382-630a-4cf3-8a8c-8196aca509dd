import { Outlet } from "react-router-dom";
import NavbarTabStrip from "@/components/navbars/NavbarTabStrip";
import FooterRulerIndex from "@/components/sections/footer/FooterRulerIndex";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="default" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarTabStrip
          brand="Amazing Creations"
          navItems={[
            {
              name: "Home",
              href: "#hero"
            },
            {
              name: "Who We Are",
              href: "#about"
            },
            {
              name: "Programs",
              href: "#services"
            },
            {
              name: "Movie Stories",
              href: "#gallery"
            },
            {
              name: "Locations",
              href: "#locations"
            },
            {
              name: "Daily Adventures",
              href: "#adventures"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Enroll Now",
            href: "#contact"
          }}
          introDelay={1.6}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="default" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterRulerIndex
          wordmark="Amazing Creations"
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "#hero"
                },
                {
                  text: "Who We Are",
                  href: "#about"
                },
                {
                  text: "Programs & Care",
                  href: "#services"
                },
                {
                  text: "Cartoon Movie Stories",
                  href: "#gallery"
                },
                {
                  text: "Our Locations",
                  href: "#locations"
                },
                {
                  text: "Parent Reviews",
                  href: "#testimonial"
                },
                {
                  text: "Contact & Enroll",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Connect & Locations",
              links: [
                {
                  text: "Instagram (@ouramazingcreations)",
                  href: "https://www.instagram.com/ouramazingcreations/"
                },
                {
                  text: "Directions: 8114 Castor Ave",
                  href: "https://www.google.com/maps/search/?api=1&query=8114+Castor+Ave,+Philadelphia,+PA+19152"
                },
                {
                  text: "Directions: 8962 Ashton Rd",
                  href: "https://www.google.com/maps/search/?api=1&query=8962+Ashton+Rd,+Philadelphia,+PA+19136"
                },
                {
                  text: "Directions: 1616 Orthodox St",
                  href: "https://www.google.com/maps/search/?api=1&query=1616+Orthodox+St,+Philadelphia,+PA+19124"
                },
                {
                  text: "Castor Ave Center: (215) 609-4499",
                  href: "tel:2156094499"
                },
                {
                  text: "Ashton Rd Center: (215) 478-8599",
                  href: "tel:2154788599"
                },
                {
                  text: "Orthodox St Center: (215) 535-1118",
                  href: "tel:2155351118"
                },
                {
                  text: "Email Center",
                  href: "mailto:info@amazingcreationsphilly.com"
                }
              ]
            }
          ]}
          city="Philadelphia"
          timeZone="America/New_York"
          copyright="© 2026 Amazing Creations Child Development. All rights reserved."
          backToTop="Back to top"
        />
      </footer>
    </div>
  );
}

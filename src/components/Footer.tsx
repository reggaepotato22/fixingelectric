import { Zap } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground py-12 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-primary rounded-lg">
                <Zap className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">
                Fixing<span className="text-primary">Electric</span>
              </span>
            </div>
            <p className="text-sm text-secondary-foreground/80">
              Trusted, licensed, and insured electricians providing reliable
              residential, commercial, and industrial electrical services across
              Brooklyn Park, MN and surrounding areas.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm text-secondary-foreground/80">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Residential Wiring & Repairs
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Smart Home Automation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Commercial Electrical Works
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Industrial Maintenance
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Solar & EV Chargers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Lighting & Panel Upgrades
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-secondary-foreground/80">
              <li>
                <a href="#about" className="hover:text-primary transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-primary transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-primary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-sm text-secondary-foreground/80">
              <li>
                📍 6901 Brunswick Ave N, Brooklyn Park, MN 55429
              </li>
              <li>
                ☎️{" "}
                <a
                  href="tel:+17634858158"
                  className="hover:text-primary transition-colors"
                >
                  +1 (763) 485-8158
                </a>
              </li>
              <li>
                ✉️{" "}
                <a
                  href="mailto:service@fixingelectric.com"
                  className="hover:text-primary transition-colors"
                >
                  service@fixingelectric.com
                </a>
              </li>
              <li>⏰ 24/7 Emergency Service (Closed Saturdays)</li>
              <li>⚡ Licensed • Insured • Bonded</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border/50 text-center text-sm text-secondary-foreground/60">
          <p>
            &copy; {currentYear} FixingElectric. All rights reserved. | Same-day
            services available | Safety & quality guaranteed.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

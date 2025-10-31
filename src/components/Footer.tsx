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
              Your trusted electrical service provider for residential, commercial, and industrial needs.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-secondary-foreground/80">
              <li><a href="#" className="hover:text-primary transition-colors">Electrical Repair</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Installation</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Smart Home</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Commercial</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-secondary-foreground/80">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Testimonials</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-secondary-foreground/80">
              <li>+1 (555) 123-4567</li>
              <li>info@fixingelectric.com</li>
              <li>24/7 Emergency Service</li>
              <li>Licensed & Bonded</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border/50 text-center text-sm text-secondary-foreground/60">
          <p>&copy; {currentYear} FixingElectric. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
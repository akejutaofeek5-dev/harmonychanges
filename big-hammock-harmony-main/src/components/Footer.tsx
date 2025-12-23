import { MapPin, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-navy-dark py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Logo & Info */}
          <div className="text-center md:text-left">
            <div className="flex items-center gap-3 justify-center md:justify-start mb-3">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                <span className="text-primary font-display font-bold text-lg">BH</span>
              </div>
              <div>
                <h2 className="text-primary-foreground font-display text-xl font-semibold">
                  Big Hammock Management
                </h2>
              </div>
            </div>
            <p className="text-accent font-display italic text-sm">
              Managing projects. Maximizing value.
            </p>
          </div>

          {/* Contact */}
          <div className="flex flex-col sm:flex-row gap-6 text-sm">
            <a 
              href="tel:5616082932"
              className="flex items-center gap-2 text-primary-foreground/70 hover:text-accent transition-colors"
            >
              <Phone className="w-4 h-4" />
              (561) 608-2932
            </a>
            <div className="flex items-center gap-2 text-primary-foreground/70">
              <MapPin className="w-4 h-4" />
              839 SE 5th Street, Ocala, FL 34471
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/40 text-sm">
            © {new Date().getFullYear()} Big Hammock Management LLC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

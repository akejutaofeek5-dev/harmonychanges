import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
              <span className="text-primary-foreground font-display font-bold text-lg">BH</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-primary-foreground font-display text-xl font-semibold leading-tight">
                Big Hammock
              </h1>
              <p className="text-primary-foreground/70 text-xs tracking-wider uppercase">
                Management LLC
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/services" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm font-medium">
              Services
            </Link>
            <Link to="/about" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm font-medium">
              About Us
            </Link>
            <Link to="/contact" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm font-medium">
              Contact
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a href="tel:5616082932" className="flex items-center gap-2 text-accent hover:text-gold-light transition-colors">
              <Phone className="w-4 h-4" />
              <span className="font-medium">(561) 608-2932</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-primary-foreground p-2"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden pt-4 pb-2 border-t border-primary-foreground/10 mt-4">
            <div className="flex flex-col gap-4">
              <Link to="/services" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm font-medium">
                Services
              </Link>
              <Link to="/about" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm font-medium">
                About Us
              </Link>
              <Link to="/contact" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm font-medium">
                Contact
              </Link>
              <a href="tel:5616082932" className="flex items-center gap-2 text-accent">
                <Phone className="w-4 h-4" />
                <span className="font-medium">(561) 608-2932</span>
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;

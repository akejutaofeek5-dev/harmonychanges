import { Building2, ClipboardList, Home, Wrench, ExternalLink, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const services = [
  {
    icon: Building2,
    title: "Property Management",
    description: "Extensive experience managing all property types and servicing a diverse investor base throughout Central Florida."
  },
  {
    icon: ClipboardList,
    title: "Project Management",
    description: "Our project management division provides clients with unbiased and definitive asset performance reviews."
  },
  {
    icon: Home,
    title: "Tenant Relations",
    description: "Thorough screening processes and ongoing tenant communication to ensure reliable, long-term occupancy."
  },
  {
    icon: Wrench,
    title: "Maintenance & Repairs",
    description: "24/7 maintenance coordination with trusted local contractors to keep your properties in excellent condition."
  }
];

const stats = [
  { value: "50+", label: "Properties Managed" },
  { value: "15+", label: "Years Experience" },
  { value: "100%", label: "Client Satisfaction" }
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-primary">
        <div className="container mx-auto px-6">
          <Link to="/" className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-accent transition-colors mb-6">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <p className="text-accent font-medium tracking-wider uppercase text-sm mb-3">
            Our Services
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground leading-tight max-w-3xl">
            Comprehensive Property Solutions
          </h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="container mx-auto px-6">
          {/* Top Section with Headline and Stats */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mb-20">
            {/* Left - Headline */}
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground leading-tight mb-6">
                Central Florida experts who put the community first.
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                We offer comprehensive property management services for residential housing, 
                apartment homes, and mixed-use developments throughout the Ocala area.
              </p>
              <Button 
                size="lg"
                className="bg-accent hover:bg-gold-light text-accent-foreground font-semibold px-8 shadow-gold"
                asChild
              >
                <Link to="/about">Learn More About Us</Link>
              </Button>
            </div>

            {/* Right - Stats and Description */}
            <div className="flex flex-col justify-center">
              <p className="text-muted-foreground leading-relaxed mb-8">
                Our business model combines local market expertise crucial to the success of each property. 
                Every property is staffed by qualified real estate professionals; each team member has been 
                specially trained to think like an owner and to take pride in resident satisfaction.
              </p>
              <div className="flex flex-wrap gap-8 md:gap-12">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-4xl md:text-5xl font-display font-bold text-primary mb-1">
                      {stat.value}
                    </p>
                    <p className="text-muted-foreground text-sm">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-20">
            {services.map((service, index) => (
              <div 
                key={service.title}
                className="group flex gap-5 p-6 bg-card rounded-xl shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 rounded-xl bg-primary/5 group-hover:bg-accent/10 flex items-center justify-center flex-shrink-0 transition-colors duration-300">
                  <service.icon className="w-8 h-8 text-primary group-hover:text-accent transition-colors duration-300" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-display font-semibold text-foreground">
                      {service.title}
                    </h3>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors duration-300" />
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Section - Vertical Integration */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left - Content */}
            <div>
              <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground leading-tight mb-6">
                Full-service management allows us to work smarter, faster, and with better results.
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our dedication to excellence characterizes who we are and is our competitive advantage—the 
                intangible advantage we have over our competitors.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                It's evident in our client relationships, the products and services we provide, and the way 
                we do business throughout Central Florida.
              </p>
              <Button 
                variant="outline"
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold px-8"
                asChild
              >
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>

            {/* Right - Visual Element */}
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-primary/10 rounded-3xl p-8 md:p-12">
                <div className="bg-card rounded-2xl shadow-medium p-6 md:p-8">
                  <p className="text-accent font-medium tracking-wider uppercase text-sm mb-2">
                    Big Hammock Management
                  </p>
                  <h4 className="text-2xl font-display font-bold text-foreground mb-4">
                    World-class property management services!
                  </h4>
                  <p className="text-muted-foreground mb-6">
                    As a leader in the Central Florida rental housing sector, we provide a comprehensive 
                    range of end-to-end management services.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button 
                      className="bg-primary hover:bg-primary-light text-primary-foreground font-semibold"
                      asChild
                    >
                      <Link to="/contact">Contact Us</Link>
                    </Button>
                    <Button 
                      variant="outline"
                      className="border-border text-foreground hover:bg-muted"
                      asChild
                    >
                      <a href="tel:5616082932">Call Now</a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;

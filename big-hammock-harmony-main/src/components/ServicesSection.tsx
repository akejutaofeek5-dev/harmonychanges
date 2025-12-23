import { Building2, ClipboardList, Home, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: Building2,
    title: "Property Management",
    description: "Comprehensive management solutions for residential and commercial properties."
  },
  {
    icon: ClipboardList,
    title: "Project Management",
    description: "Expert oversight of construction and renovation projects."
  },
  {
    icon: Home,
    title: "Tenant Relations",
    description: "Thorough screening and ongoing tenant communication."
  },
  {
    icon: Wrench,
    title: "Maintenance & Repairs",
    description: "24/7 coordination with trusted local contractors."
  }
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 md:py-28 bg-cream">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-accent font-medium tracking-wider uppercase text-sm mb-3">
            What We Do
          </p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Comprehensive Property Solutions
          </h2>
          <p className="text-muted-foreground text-lg">
            From day-to-day management to large-scale projects, we handle every aspect 
            of property ownership with professionalism and care.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {services.map((service, index) => (
            <Card 
              key={service.title}
              className="group bg-card border-0 shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className="w-14 h-14 rounded-xl bg-primary/5 group-hover:bg-accent/10 flex items-center justify-center mb-5 transition-colors duration-300">
                  <service.icon className="w-7 h-7 text-primary group-hover:text-accent transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-display font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button 
            size="lg"
            className="bg-accent hover:bg-gold-light text-accent-foreground font-semibold px-8 shadow-gold"
            asChild
          >
            <Link to="/services">View All Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

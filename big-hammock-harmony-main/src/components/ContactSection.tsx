import { Phone, MapPin, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 md:py-28 bg-primary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Info */}
          <div>
            <p className="text-accent font-medium tracking-wider uppercase text-sm mb-3">
              Get In Touch
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-6">
              Ready to Simplify Your Property Management?
            </h2>
            <p className="text-primary-foreground/70 text-lg leading-relaxed mb-10">
              Contact us today to discuss how Big Hammock Management can help you 
              maximize your property investments with professional, personalized service.
            </p>

            <div className="space-y-6">
              <a 
                href="tel:5616082932"
                className="flex items-start gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                  <Phone className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-primary-foreground/50 text-sm mb-1">Phone</p>
                  <p className="text-primary-foreground font-semibold text-lg group-hover:text-accent transition-colors">
                    (561) 608-2932
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-primary-foreground/50 text-sm mb-1">Email</p>
                  <a href="mailto:jamesw80@bighammockmgt.com" className="text-primary-foreground font-semibold block hover:text-accent transition-colors">
                    jamesw80@bighammockmgt.com
                  </a>
                  <a href="mailto:aleshabhm@bighammockmgt.com" className="text-primary-foreground font-semibold block hover:text-accent transition-colors">
                    aleshabhm@bighammockmgt.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-primary-foreground/50 text-sm mb-1">Address</p>
                  <p className="text-primary-foreground font-semibold">
                    839 SE 5th Street<br />
                    Ocala, FL 34471
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-primary-foreground/50 text-sm mb-1">Business Hours</p>
                  <p className="text-primary-foreground font-semibold">
                    Monday - Friday<br />
                    9:00 AM - 5:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Card */}
          <div className="flex items-center">
            <div className="w-full bg-card rounded-2xl p-8 md:p-10 shadow-large">
              <h3 className="text-2xl font-display font-bold text-foreground mb-4">
                Let's Discuss Your Property Needs
              </h3>
              <p className="text-muted-foreground mb-8">
                Whether you own a single property or an entire portfolio, we're here to help. 
                Call us today for a free consultation.
              </p>
              <Button 
                size="lg" 
                className="w-full bg-accent hover:bg-gold-light text-accent-foreground font-semibold shadow-gold"
                asChild
              >
                <a href="tel:5616082932">
                  <Phone className="mr-2 w-5 h-5" />
                  Call (561) 608-2932
                </a>
              </Button>
              <p className="text-center text-muted-foreground text-sm mt-4">
                No obligation • Free consultation
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

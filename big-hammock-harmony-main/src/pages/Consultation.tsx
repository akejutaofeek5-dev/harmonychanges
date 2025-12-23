import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Phone, CheckCircle, MapPin } from "lucide-react";

const Consultation = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-primary via-primary to-primary-light">
        <div className="container mx-auto px-6 text-center">
          <span className="inline-block px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-medium mb-6">
            Free Consultation
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mb-6">
            Schedule a Free Consultation
          </h1>
          <p className="text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto">
            Let's discuss how Big Hammock Management can help you achieve your property management goals.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            
            {/* Left Column - Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-display font-bold text-foreground mb-4">
                  What to Expect
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  During your free consultation, we'll discuss your property management needs and how our services can help maximize your investment returns.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  "Personalized assessment of your property needs",
                  "Overview of our management services",
                  "Transparent pricing discussion",
                  "No obligation or pressure",
                  "Expert advice from experienced professionals"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>

              <div className="bg-muted/50 rounded-2xl p-6 space-y-4">
                <h3 className="text-xl font-display font-semibold text-foreground">
                  Consultation Details
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Clock className="w-5 h-5 text-accent" />
                    <span>30-45 minutes</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Phone className="w-5 h-5 text-accent" />
                    <span>Phone or in-person available</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <MapPin className="w-5 h-5 text-accent" />
                    <span>Serving Ocala & Central Florida</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - CTA Card */}
            <div className="bg-card border border-border rounded-3xl p-8 shadow-elegant">
              <div className="text-center space-y-6">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                  <Calendar className="w-8 h-8 text-accent" />
                </div>
                
                <div>
                  <h3 className="text-2xl font-display font-bold text-foreground mb-2">
                    Ready to Get Started?
                  </h3>
                  <p className="text-muted-foreground">
                    Call us today to schedule your free consultation
                  </p>
                </div>

                <div className="py-6 border-y border-border">
                  <p className="text-sm text-muted-foreground mb-2">Call us directly at</p>
                  <a 
                    href="tel:+13525551234" 
                    className="text-3xl font-display font-bold text-primary hover:text-primary-light transition-colors"
                  >
                    (352) 555-1234
                  </a>
                </div>

                <Button 
                  size="lg" 
                  className="w-full bg-accent hover:bg-gold-light text-accent-foreground font-semibold shadow-gold"
                  asChild
                >
                  <a href="tel:+13525551234">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now
                  </a>
                </Button>

                <p className="text-sm text-muted-foreground">
                  Available Monday - Friday, 9am - 5pm EST
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4">
            Prefer to Send Us a Message?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            If you'd rather reach out via our contact form, we'll get back to you within 24 hours.
          </p>
          <Button 
            variant="outline" 
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold"
            asChild
          >
            <a href="/contact">Go to Contact Page</a>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Consultation;

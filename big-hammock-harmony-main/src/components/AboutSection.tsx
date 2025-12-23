import { Linkedin } from "lucide-react";
import jamesImage from "@/assets/james-wilson.jpg";
import aleshaImage from "@/assets/alesha-wilson.jpg";

const team = [
  {
    name: "James Wilson",
    role: "Managing Partner",
    image: jamesImage,
    linkedin: "https://www.linkedin.com/in/james-wilson-543534394/",
    description: "With over 15 years of experience in property management, James leads our team with a focus on operational excellence and client satisfaction."
  },
  {
    name: "Alesha Wilson",
    role: "Operations Manager",
    image: aleshaImage,
    linkedin: "",
    description: "Alesha brings expertise in client relations and operational coordination, ensuring smooth day-to-day management of all properties."
  }
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <p className="text-accent font-medium tracking-wider uppercase text-sm mb-3">
              Meet Our Team
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
              Dedicated Management You Can Trust
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Big Hammock Management LLC is a family-owned business committed to providing 
              exceptional property and project management services throughout Central Florida. 
              Based in Ocala, we combine local expertise with professional standards.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our hands-on approach ensures that every property we manage receives the 
              attention it deserves. We treat your investment as if it were our own, 
              maximizing value while minimizing stress.
            </p>
          </div>

          {/* Team Cards */}
          <div className="space-y-6">
            {team.map((member, index) => (
              <div 
                key={member.name}
                className="flex gap-5 p-5 bg-card rounded-xl shadow-soft hover:shadow-medium transition-shadow duration-300"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-display font-semibold text-foreground">
                      {member.name}
                    </h3>
                    {member.linkedin && (
                      <a 
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-accent transition-colors"
                      >
                        <Linkedin className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                  <p className="text-accent font-medium text-sm mb-2">
                    {member.role}
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {member.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

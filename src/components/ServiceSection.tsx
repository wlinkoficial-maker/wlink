import { ReactNode } from "react";
import { Card } from "@/components/ui/card";

interface ServiceSectionProps {
  id: string;
  title: string;
  description: string;
  image?: string;
  services: {
    title: string;
    description: string;
    icon: ReactNode;
  }[];
}

const ServiceSection = ({ id, title, description, image, services }: ServiceSectionProps) => {
  return (
    <section id={id} className="py-24 relative">
      <div className="container mx-auto px-4">
        {image && (
          <div className="mb-16 flex justify-center fade-in-up">
            <div className="relative w-full max-w-4xl h-64 md:h-96 rounded-lg overflow-hidden border border-border/30">
              <img
                src={image}
                alt={title}
                className="w-full h-full object-cover opacity-60 hover:opacity-80 transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50"></div>
            </div>
          </div>
        )}
        
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-extralight mb-4 tracking-wide text-shadow-glow">
            {title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-light">
            {description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="bg-card border-border hover:border-foreground/30 transition-all duration-300 p-6 group hover:scale-105"
            >
              <div className="mb-4 text-foreground group-hover:text-shadow-glow transition-all">
                {service.icon}
              </div>
              <h3 className="text-xl font-light mb-2 tracking-wide">{service.title}</h3>
              <p className="text-sm text-muted-foreground font-light leading-relaxed">
                {service.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;

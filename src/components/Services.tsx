import { Zap, Home, Building2, Plug, Lightbulb, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: Home,
    title: "Residential Services",
    description: "Full residential wiring, smart home automation, garage wiring, lighting, and more.",
    features: ["Home Wiring", "Smart Automation", "Lighting Design", "Panel Upgrades"],
    image: "public/images/img5.jpg"
  },
  {
    icon: Building2,
    title: "Commercial Services",
    description: "Office power and lighting, commercial wiring, generators, and electrical systems.",
    features: ["Office Wiring", "Power Systems", "Emergency Lighting", "Data Centers"],
    image: "public/images/img4.jpg"
  },
  {
    icon: Zap,
    title: "Electrical Repair",
    description: "Quick diagnosis and repair of all electrical issues with same-day service.",
    features: ["Circuit Repairs", "Fault Finding", "Same-Day Service", "Emergency Repairs"],
    image: "public/images/img3.jpg"
  },
  {
    icon: Plug,
    title: "Installation Services",
    description: "Professional installation of EV chargers, appliances, pools, hot tubs, and solar.",
    features: ["EV Chargers", "Solar Systems", "Pool/Hot Tub", "Appliances"],
    image: "public/images/img6.jpg"
  },
  {
    icon: Lightbulb,
    title: "Lighting Solutions",
    description: "Recessed cans, accent lighting, outdoor lighting, and energy-efficient solutions.",
    features: ["LED Lighting", "Accent Lights", "Outdoor Lights", "Smart Controls"],
    image: "public/images/img7.jpg"
  },
  {
    icon: Shield,
    title: "Safety & Protection",
    description: "Surge protection, circuit breakers, electrical inspections, and safety upgrades.",
    features: ["Surge Protection", "Safety Inspections", "GFCI/AFCI", "Code Compliance"],
    image: "public/images/image.png"
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-gradient-to-b from-background to-secondary/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4 animate-fade-in-up">
          <span className="text-primary font-bold text-sm uppercase tracking-wider">
            Our Services
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold">
            Complete Electrical Solutions
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From residential repairs to commercial installations, we handle all your electrical needs with expertise and care.
          </p>
        </div>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="group relative overflow-hidden hover:shadow-xl transition-all duration-500 hover:scale-105 border-2 hover:border-primary/50 bg-card animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                  style={{
                    backgroundImage: `url(${service.image})`,
                  }}
                />
                <CardContent className="relative p-8 z-10">
                  <header className="mb-4">
                    <div className="inline-flex p-4 bg-primary/10 rounded-2xl group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="w-8 h-8 text-primary" aria-hidden="true" />
                    </div>
                    <h3 className="text-2xl font-bold mt-3 group-hover:text-primary transition-colors duration-300">
                      {service.title}
                    </h3>
                  </header>

                  <p className="text-muted-foreground mb-6">
                    {service.description}
                  </p>

                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-sm text-foreground">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;

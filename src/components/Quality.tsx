import { CheckCircle2, Clock, DollarSign, Award } from "lucide-react";

const qualities = [
  {
    icon: Award,
    title: "Experienced & Qualified",
    description: "Licensed and bonded professionals with years of expertise in electrical services."
  },
  {
    icon: Clock,
    title: "Same-Day Service",
    description: "Fast response times with same-day service available in most cases."
  },
  {
    icon: DollarSign,
    title: "Upfront Pricing",
    description: "Transparent pricing with no hidden fees. You know the cost before we start."
  },
  {
    icon: CheckCircle2,
    title: "Quality Guarantee",
    description: "100% satisfaction guaranteed. We stand behind our work with comprehensive warranties."
  }
];

const Quality = () => {
  return (
    <section id="about" className="py-24 bg-secondary text-secondary-foreground relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 space-y-4 animate-fade-in-up">
          <span className="text-primary font-bold text-sm uppercase tracking-wider">
            Why Choose Us
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold">
            Quality Work Through Dedication
          </h2>
          <p className="text-xl text-secondary-foreground/80 max-w-2xl mx-auto">
            For electrical upgrades that enhance safety and efficiency, count on FixingElectric to deliver expert solutions tailored to your needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {qualities.map((quality, index) => {
            const Icon = quality.icon;
            return (
              <div
                key={index}
                className="text-center group animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex p-6 bg-primary/10 rounded-full mb-6 group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
                  <Icon className="w-12 h-12 text-primary" />
                </div>
                
                <h3 className="text-xl font-bold mb-3">
                  {quality.title}
                </h3>
                
                <p className="text-secondary-foreground/80">
                  {quality.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Additional info */}
        <div className="mt-20 text-center">
          <div className="inline-block bg-card text-card-foreground rounded-2xl p-8 shadow-xl max-w-4xl">
            <p className="text-lg leading-relaxed">
              <span className="font-bold text-primary">FixingElectric.com</span>, your provider of all your electrical needs: Full residential wiring • Smart home automation • Office power and lighting • Pools/Hot tubs • Solar • Commercial wiring • Garage wiring and additions • Generators • Surge protection • Appliance wiring • Lighting, recessed cans, fan, accent lighting • EV chargers • Circuit breakers
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Quality;
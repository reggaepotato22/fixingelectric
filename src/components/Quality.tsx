import { CheckCircle2, Clock, DollarSign, Award, ShieldCheck, Headphones, Home } from "lucide-react";

const qualities = [
  {
    icon: Award,
    title: "Experienced & Qualified",
    description:
      "Licensed, insured, and bonded electricians with years of hands-on experience in residential, commercial, and industrial projects.",
  },
  {
    icon: Clock,
    title: "Same-Day Service",
    description:
      "Fast, reliable response with same-day electrical services available in most cases to keep your power running smoothly.",
  },
  {
    icon: DollarSign,
    title: "Upfront, Low-Cost Pricing",
    description:
      "We provide honest, transparent quotes — no hidden fees, ever. You’ll always know the cost before we begin.",
  },
  {
    icon: CheckCircle2,
    title: "Safety & Quality Guaranteed",
    description:
      "We stand behind our work with high safety standards, strict compliance, and a satisfaction guarantee on all jobs.",
  },
  {
    icon: Headphones,
    title: "24/7 Emergency Support",
    description:
      "Power outage or electrical fault? Our team is ready to assist any time of day or night — except Saturdays.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted & Local",
    description:
      "A local, family-owned company serving Brooklyn Park and the greater MN area with integrity and community values.",
  },
];

const Quality = () => {
  return (
    <section
      id="about"
      className="py-24 bg-secondary text-secondary-foreground relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section heading */}
        <div className="text-center mb-16 space-y-4 animate-fade-in-up">
          <span className="text-primary font-bold text-sm uppercase tracking-wider">
            Why Choose Us
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold">
            Quality Work Through Dedication
          </h2>
          <p className="text-xl text-secondary-foreground/80 max-w-2xl mx-auto">
            At <span className="text-primary font-semibold">FixingElectric</span>, 
            we combine professionalism, efficiency, and genuine care to ensure every
            project — big or small — is done safely, on time, and to the highest standard. We are a locally, family owned and operated company based in Minnesota, USA. We have been serving residential and commercial customers in the state.
          </p>
        </div>

        {/* Qualities grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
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

                <h3 className="text-xl font-bold mb-3">{quality.title}</h3>

                <p className="text-secondary-foreground/80">
                  {quality.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Additional info / summary */}
        <div className="mt-20 text-center">
          <div className="inline-block bg-card text-card-foreground rounded-2xl p-8 shadow-xl max-w-5xl">
            <p className="text-lg leading-relaxed">
              <span className="font-bold text-primary">FixingElectric.com</span>{" "}
              offers a complete range of professional electrical services:
              <br />
              <span className="text-secondary-foreground/90">
                <strong>Residential:</strong> Full wiring, Smart Home Automation, Pools/Hot Tubs, Solar, Garage Wiring, Generators, Surge Protection, Appliance Wiring, Lighting, EV Chargers, Circuit Breakers, New Construction, Repairs & Remodeling, Service Upgrades, Electrical Inspections.
              </span>
              <br />
              <span className="text-secondary-foreground/90">
                <strong>Commercial:</strong> Electrical design, installation, remodeling, and maintenance for offices, hotels, schools, banks, churches, and hospitals.
              </span>
              <br />
              <span className="text-secondary-foreground/90">
                <strong>Industrial:</strong> Troubleshooting, repair, and maintenance of industrial systems and machines.
              </span>
              <br />
              <span className="text-secondary-foreground/90">
                <strong>Upgrades & Repairs:</strong> Lighting upgrades, Ceiling fans, Backup generators, Rewiring, and Electrical panel/service upgrades.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Quality;

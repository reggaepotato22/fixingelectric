import { useState } from "react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const [isGlowing, setIsGlowing] = useState(false);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-muted overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "1s" }} />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-block">
              <span className="text-primary font-bold text-sm uppercase tracking-wider px-4 py-2 bg-primary/10 rounded-full">
                Licensed & Bonded Electricians
              </span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              When It Comes To{" "}
              <span className="text-primary">Reliability</span>, We Are The One You Need!
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed">
              Our comprehensive suite of professional services caters for all your electrical problems and needs. We do repair, installation and consultation service.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Request Service
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold px-8 py-6 text-lg transition-all duration-300 hover:scale-105"
              >
                Learn More
              </Button>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div>
                <div className="text-3xl font-bold text-primary">15+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">1000+</div>
                <div className="text-sm text-muted-foreground">Projects Done</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Support</div>
              </div>
            </div>
          </div>

          {/* Right content - Interactive Lightbulb */}
          <div 
            className="relative flex items-center justify-center"
            onMouseEnter={() => setIsGlowing(true)}
            onMouseLeave={() => setIsGlowing(false)}
          >
            <div className={`relative transition-all duration-500 ${isGlowing ? 'scale-110' : 'scale-100'}`}>
              {/* Glow effect */}
              <div 
                className={`absolute inset-0 transition-all duration-500 ${
                  isGlowing 
                    ? 'opacity-100 scale-150' 
                    : 'opacity-0 scale-100'
                }`}
                style={{
                  background: 'radial-gradient(circle, hsl(38 100% 50% / 0.6) 0%, transparent 70%)',
                  filter: 'blur(40px)',
                }}
              />
              
              {/* Lightbulb SVG */}
              <svg
                width="400"
                height="400"
                viewBox="0 0 200 200"
                className="relative z-10"
              >
                {/* Base/Socket */}
                <rect
                  x="75"
                  y="140"
                  width="50"
                  height="15"
                  fill="hsl(0 0% 20%)"
                  rx="2"
                />
                <rect
                  x="77"
                  y="155"
                  width="46"
                  height="8"
                  fill="hsl(0 0% 30%)"
                />
                
                {/* Bulb glass */}
                <ellipse
                  cx="100"
                  cy="80"
                  rx="45"
                  ry="60"
                  fill={isGlowing ? "hsl(38 100% 50%)" : "hsl(0 0% 90%)"}
                  className="transition-all duration-500"
                  style={{
                    filter: isGlowing ? 'drop-shadow(0 0 30px hsl(38 100% 50%))' : 'none'
                  }}
                />
                
                {/* Filament */}
                <path
                  d="M 85 80 Q 85 90, 90 95 T 100 100 T 110 95 Q 115 90, 115 80"
                  stroke={isGlowing ? "hsl(24 100% 50%)" : "hsl(0 0% 40%)"}
                  strokeWidth="3"
                  fill="none"
                  className="transition-all duration-500"
                  style={{
                    filter: isGlowing ? 'drop-shadow(0 0 10px hsl(38 100% 50%))' : 'none'
                  }}
                />
                <line
                  x1="100"
                  y1="70"
                  x2="100"
                  y2="100"
                  stroke={isGlowing ? "hsl(24 100% 50%)" : "hsl(0 0% 40%)"}
                  strokeWidth="2"
                  className="transition-all duration-500"
                />

                {/* Light rays when glowing */}
                {isGlowing && (
                  <g className="animate-pulse-glow">
                    <line x1="100" y1="30" x2="100" y2="10" stroke="hsl(38 100% 50%)" strokeWidth="3" strokeLinecap="round" />
                    <line x1="140" y1="50" x2="155" y2="35" stroke="hsl(38 100% 50%)" strokeWidth="3" strokeLinecap="round" />
                    <line x1="60" y1="50" x2="45" y2="35" stroke="hsl(38 100% 50%)" strokeWidth="3" strokeLinecap="round" />
                    <line x1="155" y1="80" x2="175" y2="80" stroke="hsl(38 100% 50%)" strokeWidth="3" strokeLinecap="round" />
                    <line x1="45" y1="80" x2="25" y2="80" stroke="hsl(38 100% 50%)" strokeWidth="3" strokeLinecap="round" />
                  </g>
                )}
              </svg>

              {/* Hover instruction */}
              <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 text-center">
                <p className={`text-sm font-medium transition-opacity duration-300 ${isGlowing ? 'opacity-0' : 'opacity-100'}`}>
                  <span className="text-primary">Hover to light up!</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
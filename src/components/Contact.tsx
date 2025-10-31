import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Phone, Mail, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Request Submitted!",
      description: "We'll get back to you within 24 hours.",
    });
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-muted to-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left side - Contact Info */}
          <div className="space-y-8 animate-fade-in-up">
            <div className="space-y-4">
              <span className="text-primary font-bold text-sm uppercase tracking-wider">
                Get In Touch
              </span>
              <h2 className="text-4xl lg:text-5xl font-bold">
                Request a Service
              </h2>
              <p className="text-xl text-muted-foreground">
                Fill out the form and our team will get back to you promptly. We're here to solve your electrical problems quickly and efficiently.
              </p>
            </div>

            <div className="space-y-6 pt-8">
              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors duration-300">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Phone</h4>
                  <p className="text-muted-foreground">+1 (555) 123-4567</p>
                  <p className="text-sm text-muted-foreground">24/7 Emergency Line</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors duration-300">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Email</h4>
                  <p className="text-muted-foreground">info@fixingelectric.com</p>
                  <p className="text-sm text-muted-foreground">We respond within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors duration-300">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Service Area</h4>
                  <p className="text-muted-foreground">Serving All Local Areas</p>
                  <p className="text-sm text-muted-foreground">Residential, Commercial & Industrial</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Contact Form */}
          <div className="bg-card p-8 rounded-2xl shadow-xl border-2 border-border animate-fade-in-up">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Name *
                </label>
                <Input
                  id="name"
                  placeholder="Your full name"
                  required
                  className="border-2 focus:border-primary"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email *
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  required
                  className="border-2 focus:border-primary"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium mb-2">
                  Contact Number *
                </label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+1 (234) 112-1234"
                  required
                  className="border-2 focus:border-primary"
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-medium mb-2">
                  Service Needed *
                </label>
                <Select required>
                  <SelectTrigger className="border-2 focus:border-primary">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="repair">Electrical Repair</SelectItem>
                    <SelectItem value="installation">Electrical Installation</SelectItem>
                    <SelectItem value="inquiry">Make an Inquiry</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label htmlFor="premise" className="block text-sm font-medium mb-2">
                  Premise Type *
                </label>
                <Select required>
                  <SelectTrigger className="border-2 focus:border-primary">
                    <SelectValue placeholder="Select premise type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="residential">Residential</SelectItem>
                    <SelectItem value="commercial">Commercial</SelectItem>
                    <SelectItem value="industrial">Industrial</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label htmlFor="details" className="block text-sm font-medium mb-2">
                  Problem Details *
                </label>
                <Textarea
                  id="details"
                  placeholder="e.g., My bulbs are flickering"
                  rows={4}
                  required
                  className="border-2 focus:border-primary"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Submit Request
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
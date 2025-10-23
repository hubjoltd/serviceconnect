import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Scale, Briefcase, Users, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import heroImage from "@assets/generated_images/Professional_consultation_office_interior_3d39e61e.png";

const quickServices = [
  {
    icon: Scale,
    title: "Legal Advice",
    description: "Expert legal consultation for your business needs",
    price: "From $200/session",
  },
  {
    icon: Briefcase,
    title: "Business Consulting",
    description: "Strategic guidance to grow your business",
    price: "From $150/hour",
  },
  {
    icon: Users,
    title: "Professional Coaching",
    description: "Personal development and career coaching",
    price: "From $100/session",
  },
];

export default function Home() {
  return (
    <div className="pb-20">
      {/* Hero Section */}
      <div className="relative min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Professional consultation office"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/30" />
        </div>
        
        <div className="relative z-10 text-center px-6 py-12 max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" data-testid="text-hero-title">
            Expert Professional Services
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
            Legal, Consulting & Coaching services tailored to your needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="w-full sm:w-auto min-h-12" data-testid="button-contact-hero">
                Get Started
              </Button>
            </Link>
            <Link href="/services">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto min-h-12 bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
                data-testid="button-services-hero"
              >
                View Services
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Trust Badge */}
      <div className="bg-success/10 border-l-4 border-success py-3 px-6 mx-4 mt-6">
        <p className="text-sm font-medium text-foreground" data-testid="text-privacy-badge">
          🔒 Privacy First - No data collection or tracking
        </p>
      </div>

      {/* Services Overview */}
      <div className="max-w-2xl mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-center">
          Our Services
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {quickServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="p-6 hover-elevate active-elevate-2"
                data-testid={`card-service-${index}`}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-medium mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                    {service.description}
                  </p>
                  <p className="text-base font-semibold text-primary" data-testid={`text-price-${index}`}>
                    {service.price}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

        <Link href="/services">
          <Button
            variant="outline"
            className="w-full min-h-12"
            data-testid="button-view-all-services"
          >
            View All Services
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </div>
    </div>
  );
}

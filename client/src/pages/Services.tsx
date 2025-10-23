import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Scale, Briefcase, Users, Check } from "lucide-react";
import { Link } from "wouter";

const services = [
  {
    icon: Scale,
    title: "Legal Advice",
    description: "Professional legal consultation for individuals and businesses",
    price: "From $200/session",
    priceNote: "Initial consultation: 1 hour",
    features: [
      "Contract review and drafting",
      "Business formation guidance",
      "Legal compliance advisory",
      "Dispute resolution consultation",
    ],
  },
  {
    icon: Briefcase,
    title: "Business Consulting",
    description: "Strategic guidance to accelerate your business growth",
    price: "From $150/hour",
    priceNote: "Flexible packages available",
    features: [
      "Business strategy development",
      "Market analysis and research",
      "Process optimization",
      "Growth planning and execution",
    ],
  },
  {
    icon: Users,
    title: "Professional Coaching",
    description: "Personalized coaching for career and personal development",
    price: "From $100/session",
    priceNote: "Sessions: 45-60 minutes",
    features: [
      "Career transition support",
      "Leadership development",
      "Goal setting and accountability",
      "Work-life balance strategies",
    ],
  },
];

export default function Services() {
  return (
    <div className="pb-20">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-semibold mb-2" data-testid="text-page-title">
            Our Services
          </h1>
          <p className="text-base text-muted-foreground leading-relaxed">
            Professional services with transparent pricing and personalized approach
          </p>
        </div>

        <div className="space-y-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="overflow-hidden" data-testid={`card-service-detail-${index}`}>
                <div className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-xl md:text-2xl font-medium mb-2">
                        {service.title}
                      </h2>
                      <p className="text-base text-muted-foreground leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <div className="bg-accent/50 rounded-lg p-4 mb-4">
                    <p className="text-lg font-semibold text-foreground mb-1" data-testid={`text-price-detail-${index}`}>
                      {service.price}
                    </p>
                    <p className="text-sm text-muted-foreground">{service.priceNote}</p>
                  </div>

                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                        <p className="text-base leading-relaxed">{feature}</p>
                      </div>
                    ))}
                  </div>

                  <Link href="/contact">
                    <Button className="w-full min-h-12" data-testid={`button-contact-service-${index}`}>
                      Get in Touch
                    </Button>
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground mb-4">
            Custom packages and extended sessions available upon request
          </p>
        </div>
      </div>
    </div>
  );
}

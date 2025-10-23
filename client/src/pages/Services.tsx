import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Scale, Briefcase, Users, Check, ArrowRight, Calendar, Clock } from "lucide-react";
import { Link } from "wouter";
import legalImage from "@assets/stock_images/professional_lawyer__46e6545a.jpg";
import consultingImage from "@assets/stock_images/business_consulting__49ecc047.jpg";
import coachingImage from "@assets/stock_images/professional_coachin_96e45685.jpg";

const services = [
  {
    icon: Scale,
    title: "Legal Consultation",
    price: "₹15,000/session",
    duration: "1 hour initial consultation",
    description: "Professional legal advice for individuals and businesses. Navigate complex legal matters with expert guidance.",
    borderColor: "border-l-blue-500",
    bgColor: "bg-blue-50 dark:bg-blue-950/20",
    image: legalImage,
    nextAvailable: "Today, 2:00 PM",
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
    price: "₹12,000/hour",
    duration: "Flexible packages available",
    description: "Strategic business consulting to accelerate growth and optimize operations for sustainable success.",
    borderColor: "border-l-purple-500",
    bgColor: "bg-purple-50 dark:bg-purple-950/20",
    image: consultingImage,
    nextAvailable: "Tomorrow, 10:00 AM",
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
    price: "₹8,000/session",
    duration: "45-60 minute sessions",
    description: "Personalized coaching for career advancement and personal development. Unlock your full potential.",
    borderColor: "border-l-green-500",
    bgColor: "bg-green-50 dark:bg-green-950/20",
    image: coachingImage,
    nextAvailable: "Wed, 4:00 PM",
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
    <div className="pb-20 bg-background">
      {/* Header */}
      <div className="border-b border-border bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-2xl mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold mb-1" data-testid="text-page-title">
            Our Services
          </h1>
          <p className="text-sm text-muted-foreground">
            Professional services with transparent pricing
          </p>
        </div>
      </div>

      {/* Services List */}
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="space-y-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className={`border-l-4 ${service.borderColor} overflow-hidden`}
                data-testid={`card-service-detail-${index}`}
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className={`${service.bgColor}`}>
                  {/* Header */}
                  <div className="p-4 border-b border-border/50">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-12 h-12 rounded-lg bg-background/80 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-foreground" />
                      </div>
                      
                      <div className="flex-1">
                        <h2 className="text-xl font-semibold mb-2">
                          {service.title}
                        </h2>
                        <div className="flex items-center gap-2 mb-2">
                          <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">
                            Next: {service.nextAvailable}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-sm">
                          <span className="font-semibold text-primary" data-testid={`text-price-detail-${index}`}>
                            {service.price}
                          </span>
                          <span className="text-muted-foreground">•</span>
                          <span className="text-muted-foreground text-xs">
                            {service.duration}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Features */}
                  <div className="p-4 bg-background/50">
                    <p className="text-xs font-medium text-muted-foreground mb-3 uppercase tracking-wide">
                      What's Included
                    </p>
                    <div className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                          <p className="text-sm leading-relaxed">{feature}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="p-4 pt-0">
                    <Link href="/contact">
                      <Button className="w-full min-h-11" data-testid={`button-contact-service-${index}`}>
                        Book Consultation
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Footer Note */}
        <div className="mt-6 text-center p-4 bg-accent/30 rounded-lg">
          <p className="text-sm text-muted-foreground">
            Custom packages and extended sessions available upon request
          </p>
        </div>
      </div>
    </div>
  );
}

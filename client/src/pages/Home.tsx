import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Scale, Briefcase, Users, ArrowRight, Phone, MessageCircle, Calendar, Clock } from "lucide-react";
import { Link } from "wouter";
import legalImage from "@assets/stock_images/professional_lawyer__46e6545a.jpg";
import consultingImage from "@assets/stock_images/business_consulting__49ecc047.jpg";
import coachingImage from "@assets/stock_images/professional_coachin_96e45685.jpg";

const featuredServices = [
  {
    icon: Scale,
    title: "Legal Consultation",
    price: "₹15,000/session",
    duration: "1 hour",
    description: "Expert legal advice for your business and personal matters",
    borderColor: "border-l-blue-500",
    bgColor: "bg-blue-50 dark:bg-blue-950/20",
    image: legalImage,
    nextAvailable: "Today, 2:00 PM",
    date: "Mon, Jan 22",
  },
  {
    icon: Briefcase,
    title: "Business Strategy",
    price: "₹12,000/hour",
    duration: "Flexible",
    description: "Strategic planning and growth consulting for your business",
    borderColor: "border-l-purple-500",
    bgColor: "bg-purple-50 dark:bg-purple-950/20",
    image: consultingImage,
    nextAvailable: "Tomorrow, 10:00 AM",
    date: "Tue, Jan 23",
  },
  {
    icon: Users,
    title: "Professional Coaching",
    price: "₹8,000/session",
    duration: "45-60 min",
    description: "Career development and personal growth coaching",
    borderColor: "border-l-green-500",
    bgColor: "bg-green-50 dark:bg-green-950/20",
    image: coachingImage,
    nextAvailable: "Wed, 4:00 PM",
    date: "Wed, Jan 24",
  },
];

export default function Home() {
  const handleCall = () => {
    window.location.href = "tel:+1234567890";
  };

  const handleWhatsApp = () => {
    window.open("https://wa.me/1234567890", "_blank");
  };

  return (
    <div className="pb-20 bg-background">
      {/* Header */}
      <div className="bg-gradient-to-b from-primary/10 to-background border-b border-border">
        <div className="max-w-2xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-2" data-testid="text-hero-title">
            Professional Services
          </h1>
          <p className="text-muted-foreground mb-6">
            Expert consultation • Transparent pricing • No commitment required
          </p>
          
          {/* Quick Actions */}
          <div className="flex gap-3">
            <Button
              onClick={handleCall}
              variant="default"
              className="flex-1 min-h-11"
              data-testid="button-call-quick"
            >
              <Phone className="w-4 h-4 mr-2" />
              Call Now
            </Button>
            <Button
              onClick={handleWhatsApp}
              className="flex-1 min-h-11 bg-whatsapp hover:bg-whatsapp/90"
              data-testid="button-whatsapp-quick"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              WhatsApp
            </Button>
          </div>
        </div>
      </div>

      {/* Services List */}
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Available Services</h2>
          <Link href="/services">
            <button className="text-sm text-primary font-medium hover-elevate px-2 py-1 rounded" data-testid="link-view-all">
              View All
            </button>
          </Link>
        </div>

        <div className="space-y-6">
          {featuredServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <Link key={index} href="/services">
                <Card
                  className={`border-l-4 ${service.borderColor} hover-elevate active-elevate-2 overflow-hidden`}
                  data-testid={`card-service-${index}`}
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3 bg-background/95 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow-lg">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-primary" />
                        <span className="text-xs font-medium">{service.date}</span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`p-4 ${service.bgColor}`}>
                    <div className="flex items-start gap-3">
                      <div className="w-11 h-11 rounded-lg bg-background/80 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-foreground" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="text-lg font-semibold">{service.title}</h3>
                          <ArrowRight className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                        </div>
                        
                        <div className="flex items-center gap-2 mb-2">
                          <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">
                            Next: {service.nextAvailable}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-base font-semibold text-primary" data-testid={`text-price-${index}`}>
                            {service.price}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            • {service.duration}
                          </span>
                        </div>
                        
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>

        {/* Privacy Badge */}
        <div className="mt-6 bg-success/10 border border-success/20 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <div className="text-success text-xl">🔒</div>
            <div>
              <p className="text-sm font-medium mb-1">Privacy First</p>
              <p className="text-xs text-muted-foreground">
                No account required • No data collection • No tracking
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <Link href="/contact">
          <Button variant="outline" className="w-full mt-6 min-h-12" data-testid="button-get-started">
            Get Started - Send Enquiry
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </div>
    </div>
  );
}

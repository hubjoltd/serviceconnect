import { Card } from "@/components/ui/card";
import { Shield, Award, Users, CheckCircle } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const trustPoints = [
  {
    icon: Award,
    title: "15+ Years Experience",
    description: "Proven track record across legal, consulting, and coaching services",
  },
  {
    icon: Users,
    title: "Client-Focused Approach",
    description: "Personalized solutions tailored to your unique needs and goals",
  },
  {
    icon: Shield,
    title: "Privacy Guaranteed",
    description: "No data collection, tracking, or storage. Your information stays private.",
  },
];

export default function About() {
  return (
    <div className="pb-20 bg-background">
      {/* Header */}
      <div className="border-b border-border bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-2xl mx-auto px-4 py-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h1 className="text-2xl font-bold mb-1" data-testid="text-page-title">
                About Us
              </h1>
              <p className="text-sm text-muted-foreground">
                Professional services built on trust and expertise
              </p>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">

        {/* Introduction */}
        <Card className="p-6 mb-8">
          <p className="text-base leading-relaxed mb-4">
            We provide comprehensive professional services across legal consultation, 
            business strategy, and personal coaching. Our team of experienced professionals 
            is dedicated to helping individuals and businesses achieve their goals through 
            expert guidance and personalized support.
          </p>
          <p className="text-base leading-relaxed">
            With a commitment to transparency, quality, and client success, we've built 
            lasting relationships based on trust and proven results.
          </p>
        </Card>

        {/* Why Choose Us */}
        <div className="mb-8">
          <h2 className="text-xl md:text-2xl font-medium mb-6">Why Choose Us</h2>
          <div className="space-y-4">
            {trustPoints.map((point, index) => {
              const Icon = point.icon;
              return (
                <Card key={index} className="p-6" data-testid={`card-trust-${index}`}>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium mb-2">{point.title}</h3>
                      <p className="text-base text-muted-foreground leading-relaxed">
                        {point.description}
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Our Approach */}
        <Card className="p-6 mb-8">
          <h2 className="text-lg font-medium mb-4">Our Approach</h2>
          <div className="space-y-3">
            <div className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
              <p className="text-base leading-relaxed">
                <strong>Personalized Solutions:</strong> Every client receives tailored guidance 
                based on their unique situation and goals
              </p>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
              <p className="text-base leading-relaxed">
                <strong>Transparent Pricing:</strong> Clear, upfront pricing with no hidden fees 
                or surprises
              </p>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
              <p className="text-base leading-relaxed">
                <strong>Results-Driven:</strong> Focused on delivering measurable outcomes and 
                long-term success
              </p>
            </div>
          </div>
        </Card>

        {/* Privacy Statement */}
        <Card className="p-6 bg-success/5 border-success/20">
          <h2 className="text-lg font-medium mb-3">Our Privacy Commitment</h2>
          <p className="text-base leading-relaxed mb-4">
            We respect your privacy. This application does not collect, store, or track any 
            user data. When you submit an enquiry, your message is sent directly to us via 
            email and is not stored in any database.
          </p>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="w-4 h-4 text-success" />
              <span>No user accounts or sign-up required</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="w-4 h-4 text-success" />
              <span>No cookies or tracking technologies</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="w-4 h-4 text-success" />
              <span>Enquiry data used only to respond to your request</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="w-4 h-4 text-success" />
              <span>All communications kept confidential</span>
            </div>
          </div>
        </Card>

        {/* Footer Info */}
        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            Professional Services © 2024
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            All consultations are confidential and professional
          </p>
          <p className="text-xs text-muted-foreground mt-3">
            <a 
              href="/privacy" 
              className="text-primary hover-elevate px-2 py-1 rounded inline-block"
              data-testid="link-privacy-policy"
            >
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

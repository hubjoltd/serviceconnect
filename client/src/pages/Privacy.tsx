import { Card } from "@/components/ui/card";
import { Shield, Lock, Eye, Server, Mail, FileText } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Privacy() {
  return (
    <div className="pb-20 bg-background">
      {/* Header */}
      <div className="border-b border-border bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-2xl mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold mb-1" data-testid="text-page-title">
            Privacy Policy
          </h1>
          <p className="text-sm text-muted-foreground">
            Last updated: January 2024
          </p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Introduction */}
        <Card className="p-6 mb-6 bg-primary/5 border-primary/20">
          <div className="flex items-start gap-3 mb-3">
            <Shield className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-lg font-semibold mb-2">Your Privacy Matters</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                This Privacy Policy explains how Professional Services ("we", "us", or "our") 
                handles information in our mobile application. We are committed to protecting 
                your privacy and being transparent about our practices.
              </p>
            </div>
          </div>
        </Card>

        {/* Information Collection */}
        <Card className="p-6 mb-6">
          <div className="flex items-start gap-3 mb-4">
            <Eye className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
            <h2 className="text-xl font-semibold">Information We Collect</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <h3 className="font-medium mb-2">Contact Enquiries</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                When you submit an enquiry through our contact form, we collect:
              </p>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-4">
                <li>Your name (required)</li>
                <li>Your email address (optional)</li>
                <li>Your message or enquiry (required)</li>
              </ul>
            </div>

            <div>
              <h3 className="font-medium mb-2">Automatically Collected Information</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We do NOT collect any automatic information such as:
              </p>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-4">
                <li>Device information or identifiers</li>
                <li>IP addresses or location data</li>
                <li>Usage analytics or tracking data</li>
                <li>Cookies or similar technologies</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* How We Use Information */}
        <Card className="p-6 mb-6">
          <div className="flex items-start gap-3 mb-4">
            <FileText className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
            <h2 className="text-xl font-semibold">How We Use Your Information</h2>
          </div>
          
          <p className="text-sm text-muted-foreground leading-relaxed mb-3">
            The information you provide through enquiry forms is used solely to:
          </p>
          <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground ml-4">
            <li>Respond to your enquiry or request</li>
            <li>Provide the professional services you're interested in</li>
            <li>Communicate with you about our services</li>
          </ul>
          <p className="text-sm text-muted-foreground leading-relaxed mt-3">
            We will never sell, rent, or share your information with third parties for 
            marketing purposes.
          </p>
        </Card>

        {/* Data Storage */}
        <Card className="p-6 mb-6">
          <div className="flex items-start gap-3 mb-4">
            <Server className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
            <h2 className="text-xl font-semibold">Data Storage and Security</h2>
          </div>
          
          <div className="space-y-3">
            <div>
              <h3 className="font-medium mb-2">No Database Storage</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                This application does NOT store any user data in databases. When you submit 
                an enquiry, it is processed immediately and not retained in our systems.
              </p>
            </div>

            <div>
              <h3 className="font-medium mb-2">Email Communication</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Enquiries are sent directly via email. Your information is only retained in 
                our email system as part of our normal business correspondence and is kept 
                confidential.
              </p>
            </div>

            <div>
              <h3 className="font-medium mb-2">Security Measures</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We implement appropriate technical and organizational measures to protect 
                your information during transmission. All data sent through the app uses 
                secure HTTPS connections.
              </p>
            </div>
          </div>
        </Card>

        {/* Third-Party Services */}
        <Card className="p-6 mb-6">
          <div className="flex items-start gap-3 mb-4">
            <Lock className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
            <h2 className="text-xl font-semibold">Third-Party Services</h2>
          </div>
          
          <p className="text-sm text-muted-foreground leading-relaxed">
            This application does not integrate with any third-party analytics, advertising, 
            or tracking services. We do not use cookies, tracking pixels, or similar 
            technologies to monitor your activity.
          </p>
        </Card>

        {/* Your Rights */}
        <Card className="p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Your Rights</h2>
          
          <p className="text-sm text-muted-foreground leading-relaxed mb-3">
            You have the right to:
          </p>
          <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground ml-4">
            <li>Request information about what data we hold about you</li>
            <li>Request deletion of your information from our email records</li>
            <li>Withdraw consent for us to contact you at any time</li>
            <li>File a complaint with relevant data protection authorities</li>
          </ul>
        </Card>

        {/* Children's Privacy */}
        <Card className="p-6 mb-6">
          <h2 className="text-xl font-semibold mb-3">Children's Privacy</h2>
          
          <p className="text-sm text-muted-foreground leading-relaxed">
            Our services are not directed to individuals under the age of 18. We do not 
            knowingly collect personal information from children. If you believe we have 
            inadvertently collected information from a child, please contact us immediately.
          </p>
        </Card>

        {/* Changes to Policy */}
        <Card className="p-6 mb-6">
          <h2 className="text-xl font-semibold mb-3">Changes to This Policy</h2>
          
          <p className="text-sm text-muted-foreground leading-relaxed">
            We may update this Privacy Policy from time to time. Any changes will be posted 
            in this application with an updated "Last updated" date. We encourage you to 
            review this policy periodically.
          </p>
        </Card>

        {/* Contact Information */}
        <Card className="p-6 mb-6 bg-accent/30">
          <div className="flex items-start gap-3 mb-3">
            <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-xl font-semibold mb-2">Contact Us</h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                If you have any questions or concerns about this Privacy Policy or our data 
                practices, please contact us:
              </p>
              <Link href="/contact">
                <Button variant="default" data-testid="button-contact-privacy">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </Card>

        {/* Back to About */}
        <div className="text-center">
          <Link href="/about">
            <Button variant="outline" data-testid="button-back-about">
              Back to About
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

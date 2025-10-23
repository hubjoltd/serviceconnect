import { Card } from "@/components/ui/card";
import { Shield, Lock, Eye, Server, Mail, FileText, UserX } from "lucide-react";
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
        {/* No Data Collection Notice */}
        <Card className="p-6 mb-6 bg-success/10 border-success/30">
          <div className="flex items-start gap-3">
            <Shield className="w-7 h-7 text-success flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-xl font-bold mb-2 text-success">No Data Collection Policy</h2>
              <p className="text-sm leading-relaxed font-medium mb-3">
                This application does NOT collect, store, or track any personal data from users 
                of any age, including children.
              </p>
              <ul className="space-y-1.5 text-sm leading-relaxed">
                <li>✓ No automatic data collection</li>
                <li>✓ No cookies or tracking</li>
                <li>✓ No database storage</li>
                <li>✓ No analytics or advertising</li>
                <li>✓ Safe for all ages including children</li>
              </ul>
            </div>
          </div>
        </Card>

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
            <div className="bg-muted/30 p-4 rounded-lg">
              <p className="text-sm font-semibold mb-2">
                NO DATA COLLECTION: This app does not automatically collect any personal information.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We do not collect any information from users browsing the app. No data is collected 
                from children or adults just by using the app.
              </p>
            </div>

            <div>
              <h3 className="font-medium mb-2">Voluntary Contact Enquiries Only</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                If you choose to submit an enquiry through our contact form, you voluntarily provide:
              </p>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-4">
                <li>Your name (required)</li>
                <li>Your email address (optional)</li>
                <li>Your message or enquiry (required)</li>
              </ul>
              <p className="text-sm text-muted-foreground leading-relaxed mt-2">
                <strong>Important:</strong> This information is NOT stored in any database. It is only 
                used to respond to your enquiry.
              </p>
            </div>

            <div>
              <h3 className="font-medium mb-2">What We DO NOT Collect</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                We do NOT collect any of the following from anyone, including children:
              </p>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-4">
                <li>Device information or identifiers</li>
                <li>IP addresses or location data</li>
                <li>Usage analytics or tracking data</li>
                <li>Cookies or similar technologies</li>
                <li>Photos, audio, or video</li>
                <li>Contacts or phone information</li>
                <li>Any data automatically or in the background</li>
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
        <Card className="p-6 mb-6 bg-success/5 border-success/20">
          <div className="flex items-start gap-3 mb-3">
            <Shield className="w-6 h-6 text-success flex-shrink-0 mt-1" />
            <h2 className="text-xl font-semibold">Children's Privacy</h2>
          </div>
          
          <div className="space-y-3">
            <div className="bg-success/10 p-4 rounded-lg">
              <p className="text-sm font-bold mb-2">
                NO DATA COLLECTION FROM CHILDREN
              </p>
              <p className="text-sm leading-relaxed">
                This application does NOT collect, store, or track ANY personal information from 
                children under the age of 13 (or any other age). The app does not collect data 
                from children or adults.
              </p>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Our services are intended for adults seeking professional services. While the app 
              is safe for all ages to browse, we do not direct any services to children under 18.
            </p>

            <div className="space-y-2">
              <p className="text-sm font-medium">Child Safety Commitment:</p>
              <ul className="list-disc list-inside space-y-1.5 text-sm text-muted-foreground ml-4">
                <li>No automatic data collection from anyone, including children</li>
                <li>No tracking, cookies, or analytics that would collect child information</li>
                <li>No database storage of any user information including children's data</li>
                <li>No third-party services that could collect information from children</li>
                <li>No advertising or behavioral tracking</li>
                <li>Contact form is intended for adults only - we do not knowingly accept enquiries from children</li>
              </ul>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              If you believe we have inadvertently received information from a child under 13, 
              please contact us immediately and we will delete it from our email records.
            </p>
          </div>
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

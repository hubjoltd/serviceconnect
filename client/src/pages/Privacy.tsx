import { Card } from "@/components/ui/card";
import { Shield, FileText, Scale, Lock, Users, Link as LinkIcon, Mail } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Privacy() {
  return (
    <div className="pb-20 bg-background">
      {/* Header */}
      <div className="border-b border-border bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-3xl mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold mb-1" data-testid="text-page-title">
            Privacy Policy
          </h1>
          <p className="text-sm text-muted-foreground">
            Last updated: October 29, 2025
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
        {/* Important Notice - No Data Collection */}
        <Card className="p-6 bg-success/10 border-success/30">
          <div className="flex items-start gap-3">
            <Shield className="w-7 h-7 text-success flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-xl font-bold mb-3 text-success" data-testid="text-no-data-collection">
                IMPORTANT: We DO NOT Collect Any Data
              </h2>
              <div className="space-y-2">
                <p className="text-sm leading-relaxed font-semibold">
                  This application does NOT collect, store, or track any personal data from users of any age.
                </p>
                <p className="text-sm leading-relaxed font-semibold">
                  We DO NOT share any information with anyone because we do not collect any information in the first place.
                </p>
                <ul className="space-y-1.5 text-sm leading-relaxed mt-3">
                  <li>✓ No automatic data collection</li>
                  <li>✓ No cookies or tracking technologies</li>
                  <li>✓ No database storage of user information</li>
                  <li>✓ No analytics or advertising services</li>
                  <li>✓ No data sharing with third parties</li>
                  <li>✓ Safe for all ages including children</li>
                </ul>
              </div>
            </div>
          </div>
        </Card>

        {/* Introduction */}
        <Card className="p-6">
          <p className="text-sm leading-relaxed mb-4">
            This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            We use Your Personal data to provide and improve the Service. By using the Service, You agree to the collection and use of information in accordance with this Privacy Policy.
          </p>
        </Card>

        {/* Interpretation and Definitions */}
        <Card className="p-6">
          <div className="flex items-start gap-3 mb-4">
            <Scale className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
            <h2 className="text-xl font-semibold">Interpretation and Definitions</h2>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Interpretation</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The words whose initial letters are capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Definitions</h3>
              <p className="text-sm text-muted-foreground mb-3">For the purposes of this Privacy Policy:</p>
              <ul className="space-y-3">
                <li className="text-sm leading-relaxed">
                  <strong>Account</strong> means a unique account created for You to access our Service or parts of our Service.
                </li>
                <li className="text-sm leading-relaxed">
                  <strong>Affiliate</strong> means an entity that controls, is controlled by, or is under common control with a party, where "control" means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.
                </li>
                <li className="text-sm leading-relaxed">
                  <strong>Application</strong> refers to Suveer Consult, the software program provided by the Company.
                </li>
                <li className="text-sm leading-relaxed">
                  <strong>Company</strong> (referred to as either "the Company", "We", "Us" or "Our" in this Agreement) refers to Suveera Creations, PRAKRUTHI, SUVEERA CREATIONS, B N P COMPOUND, K R EXTENSION, MG ROAD, TUMKUR, Tumakuru, Karnataka, 572101.
                </li>
                <li className="text-sm leading-relaxed">
                  <strong>Country</strong> refers to: Karnataka, India
                </li>
                <li className="text-sm leading-relaxed">
                  <strong>Device</strong> means any device that can access the Service such as a computer, a cell phone or a digital tablet.
                </li>
                <li className="text-sm leading-relaxed">
                  <strong>Personal Data</strong> is any information that relates to an identified or identifiable individual.
                </li>
                <li className="text-sm leading-relaxed">
                  <strong>Service</strong> refers to the Application.
                </li>
                <li className="text-sm leading-relaxed">
                  <strong>Service Provider</strong> means any natural or legal person who processes the data on behalf of the Company. It refers to third-party companies or individuals employed by the Company to facilitate the Service, to provide the Service on behalf of the Company, to perform services related to the Service or to assist the Company in analyzing how the Service is used.
                </li>
                <li className="text-sm leading-relaxed">
                  <strong>Usage Data</strong> refers to data collected automatically, either generated by the use of the Service or from the Service infrastructure itself (for example, the duration of a page visit).
                </li>
                <li className="text-sm leading-relaxed">
                  <strong>You</strong> means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.
                </li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Collecting and Using Your Personal Data */}
        <Card className="p-6">
          <div className="flex items-start gap-3 mb-4">
            <FileText className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
            <h2 className="text-xl font-semibold">Collecting and Using Your Personal Data</h2>
          </div>

          {/* No Data Collection Notice */}
          <div className="bg-success/10 border border-success/30 rounded-lg p-4 mb-5">
            <div className="flex items-start gap-2">
              <Shield className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold mb-2 text-success" data-testid="text-no-data-collection-info">
                  NO DATA COLLECTION POLICY
                </p>
                <p className="text-sm leading-relaxed font-semibold mb-2">
                  This application does NOT collect any personal data from users.
                </p>
                <p className="text-sm leading-relaxed">
                  We DO NOT share any information with anyone because we do not collect any information. The information described in the sections below is part of the standard privacy policy template, but please note that our application does not actually collect this data.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <h3 className="font-semibold text-lg mb-3">Types of Data Collected</h3>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Personal Data</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                    While using Our Service, We may ask You to provide Us with certain personally identifiable information that can be used to contact or identify You. Personally identifiable information may include, but is not limited to:
                  </p>
                  <ul className="list-disc list-inside text-sm text-muted-foreground ml-4">
                    <li>Usage Data</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Usage Data</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    Usage Data is collected automatically when using the Service.
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    Usage Data may include information such as Your Device's Internet Protocol address (e.g. IP address), browser type, browser version, the pages of our Service that You visit, the time and date of Your visit, the time spent on those pages, unique device identifiers and other diagnostic data.
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    When You access the Service by or through a mobile device, We may collect certain information automatically, including, but not limited to, the type of mobile device You use, Your mobile device's unique ID, the IP address of Your mobile device, Your mobile operating system, the type of mobile Internet browser You use, unique device identifiers and other diagnostic data.
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We may also collect information that Your browser sends whenever You visit Our Service or when You access the Service by or through a mobile device.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-3">Use of Your Personal Data</h3>
              <p className="text-sm text-muted-foreground mb-3">The Company may use Personal Data for the following purposes:</p>
              <ul className="space-y-2">
                <li className="text-sm leading-relaxed">
                  <strong>To provide and maintain our Service</strong>, including to monitor the usage of our Service.
                </li>
                <li className="text-sm leading-relaxed">
                  <strong>To manage Your Account:</strong> to manage Your registration as a user of the Service. The Personal Data You provide can give You access to different functionalities of the Service that are available to You as a registered user.
                </li>
                <li className="text-sm leading-relaxed">
                  <strong>For the performance of a contract:</strong> the development, compliance and undertaking of the purchase contract for the products, items or services You have purchased or of any other contract with Us through the Service.
                </li>
                <li className="text-sm leading-relaxed">
                  <strong>To contact You:</strong> To contact You by email, telephone calls, SMS, or other equivalent forms of electronic communication, such as a mobile application's push notifications regarding updates or informative communications related to the functionalities, products or contracted services, including the security updates, when necessary or reasonable for their implementation.
                </li>
                <li className="text-sm leading-relaxed">
                  <strong>To provide You</strong> with news, special offers, and general information about other goods, services and events which We offer that are similar to those that you have already purchased or inquired about unless You have opted not to receive such information.
                </li>
                <li className="text-sm leading-relaxed">
                  <strong>To manage Your requests:</strong> To attend and manage Your requests to Us.
                </li>
                <li className="text-sm leading-relaxed">
                  <strong>For business transfers:</strong> We may use Your information to evaluate or conduct a merger, divestiture, restructuring, reorganization, dissolution, or other sale or transfer of some or all of Our assets, whether as a going concern or as part of bankruptcy, liquidation, or similar proceeding, in which Personal Data held by Us about our Service users is among the assets transferred.
                </li>
                <li className="text-sm leading-relaxed">
                  <strong>For other purposes:</strong> We may use Your information for other purposes, such as data analysis, identifying usage trends, determining the effectiveness of our promotional campaigns and to evaluate and improve our Service, products, services, marketing and your experience.
                </li>
              </ul>
            </div>

            <div>
              <p className="text-sm text-muted-foreground mb-3">We may share Your personal information in the following situations:</p>
              <ul className="space-y-2">
                <li className="text-sm leading-relaxed">
                  <strong>With Service Providers:</strong> We may share Your personal information with Service Providers to monitor and analyze the use of our Service, to contact You.
                </li>
                <li className="text-sm leading-relaxed">
                  <strong>For business transfers:</strong> We may share or transfer Your personal information in connection with, or during negotiations of, any merger, sale of Company assets, financing, or acquisition of all or a portion of Our business to another company.
                </li>
                <li className="text-sm leading-relaxed">
                  <strong>With Affiliates:</strong> We may share Your information with Our affiliates, in which case we will require those affiliates to honor this Privacy Policy. Affiliates include Our parent company and any other subsidiaries, joint venture partners or other companies that We control or that are under common control with Us.
                </li>
                <li className="text-sm leading-relaxed">
                  <strong>With business partners:</strong> We may share Your information with Our business partners to offer You certain products, services or promotions.
                </li>
                <li className="text-sm leading-relaxed">
                  <strong>With other users:</strong> when You share personal information or otherwise interact in the public areas with other users, such information may be viewed by all users and may be publicly distributed outside.
                </li>
                <li className="text-sm leading-relaxed">
                  <strong>With Your consent:</strong> We may disclose Your personal information for any other purpose with Your consent.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-3">Retention of Your Personal Data</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                The Company will retain Your Personal Data only for as long as is necessary for the purposes set out in this Privacy Policy. We will retain and use Your Personal Data to the extent necessary to comply with our legal obligations (for example, if we are required to retain your data to comply with applicable laws), resolve disputes, and enforce our legal agreements and policies.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The Company will also retain Usage Data for internal analysis purposes. Usage Data is generally retained for a shorter period of time, except when this data is used to strengthen the security or to improve the functionality of Our Service, or We are legally obligated to retain this data for longer periods.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-3">Transfer of Your Personal Data</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                Your information, including Personal Data, is processed at the Company's operating offices and in any other places where the parties involved in the processing are located. It means that this information may be transferred to — and maintained on — computers located outside of Your state, province, country or other governmental jurisdiction where the data protection laws may differ from those from Your jurisdiction.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                Your consent to this Privacy Policy followed by Your submission of such information represents Your agreement to that transfer.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The Company will take all steps reasonably necessary to ensure that Your data is treated securely and in accordance with this Privacy Policy and no transfer of Your Personal Data will take place to an organization or a country unless there are adequate controls in place including the security of Your data and other personal information.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-3">Delete Your Personal Data</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                You have the right to delete or request that We assist in deleting the Personal Data that We have collected about You.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                Our Service may give You the ability to delete certain information about You from within the Service.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                You may update, amend, or delete Your information at any time by signing in to Your Account, if you have one, and visiting the account settings section that allows you to manage Your personal information. You may also contact Us to request access to, correct, or delete any personal information that You have provided to Us.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Please note, however, that We may need to retain certain information when we have a legal obligation or lawful basis to do so.
              </p>
            </div>
          </div>
        </Card>

        {/* Disclosure of Personal Data */}
        <Card className="p-6">
          <div className="flex items-start gap-3 mb-4">
            <Lock className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
            <h2 className="text-xl font-semibold">Disclosure of Your Personal Data</h2>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Business Transactions</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                If the Company is involved in a merger, acquisition or asset sale, Your Personal Data may be transferred. We will provide notice before Your Personal Data is transferred and becomes subject to a different Privacy Policy.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Law enforcement</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Under certain circumstances, the Company may be required to disclose Your Personal Data if required to do so by law or in response to valid requests by public authorities (e.g. a court or a government agency).
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Other legal requirements</h3>
              <p className="text-sm text-muted-foreground mb-2">The Company may disclose Your Personal Data in the good faith belief that such action is necessary to:</p>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-4">
                <li>Comply with a legal obligation</li>
                <li>Protect and defend the rights or property of the Company</li>
                <li>Prevent or investigate possible wrongdoing in connection with the Service</li>
                <li>Protect the personal safety of Users of the Service or the public</li>
                <li>Protect against legal liability</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Security */}
        <Card className="p-6">
          <div className="flex items-start gap-3 mb-3">
            <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
            <h2 className="text-xl font-semibold">Security of Your Personal Data</h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The security of Your Personal Data is important to Us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While We strive to use commercially reasonable means to protect Your Personal Data, We cannot guarantee its absolute security.
          </p>
        </Card>

        {/* Children's Privacy */}
        <Card className="p-6 bg-success/5 border-success/20">
          <div className="flex items-start gap-3 mb-3">
            <Users className="w-5 h-5 text-success flex-shrink-0 mt-1" />
            <h2 className="text-xl font-semibold">Children's Privacy</h2>
          </div>
          
          <div className="bg-success/10 p-4 rounded-lg mb-4">
            <p className="text-sm font-bold mb-2" data-testid="text-children-no-data">
              NO DATA COLLECTION FROM CHILDREN
            </p>
            <p className="text-sm leading-relaxed">
              This application does NOT collect, store, or track ANY personal information from children under the age of 13 (or any other age). We do not collect data from children or adults.
            </p>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed mb-3">
            Our Service does not address anyone under the age of 13. We do not knowingly collect personally identifiable information from anyone under the age of 13. If You are a parent or guardian and You are aware that Your child has provided Us with Personal Data, please contact Us. If We become aware that We have collected Personal Data from anyone under the age of 13 without verification of parental consent, We take steps to remove that information from Our servers.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            If We need to rely on consent as a legal basis for processing Your information and Your country requires consent from a parent, We may require Your parent's consent before We collect and use that information.
          </p>
        </Card>

        {/* Links to Other Websites */}
        <Card className="p-6">
          <div className="flex items-start gap-3 mb-3">
            <LinkIcon className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
            <h2 className="text-xl font-semibold">Links to Other Websites</h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed mb-3">
            Our Service may contain links to other websites that are not operated by Us. If You click on a third party link, You will be directed to that third party's site. We strongly advise You to review the Privacy Policy of every site You visit.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            We have no control over and assume no responsibility for the content, privacy policies or practices of any third party sites or services.
          </p>
        </Card>

        {/* Changes to Privacy Policy */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-3">Changes to this Privacy Policy</h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-3">
            We may update Our Privacy Policy from time to time. We will notify You of any changes by posting the new Privacy Policy on this page.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed mb-3">
            We will let You know via email and/or a prominent notice on Our Service, prior to the change becoming effective and update the "Last updated" date at the top of this Privacy Policy.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
          </p>
        </Card>

        {/* Contact Us */}
        <Card className="p-6 bg-accent/30">
          <div className="flex items-start gap-3 mb-3">
            <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-xl font-semibold mb-2">Contact Us</h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                If you have any questions about this Privacy Policy, You can contact us:
              </p>
              <p className="text-sm font-medium">
                By email: <a href="mailto:Suveeramarketing2025@gmail.com" className="text-primary hover:underline" data-testid="link-privacy-email">Suveeramarketing2025@gmail.com</a>
              </p>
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

import type { Metadata } from "next";
import { BRAND } from "@/landing-page/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for StenifyAI - Our terms and conditions for using our services.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen pt-20 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-muted-foreground mb-8">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
            <p className="text-muted-foreground">
              By accessing and using StenifyAI, you accept and agree to be bound by the terms and 
              provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">2. Description of Service</h2>
            <p className="text-muted-foreground mb-4">
              StenifyAI provides AI-powered meeting transcription and summarization services. Our service includes:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li>Audio transcription and processing</li>
              <li>AI-generated meeting minutes and summaries</li>
              <li>Cloud storage for your meeting data</li>
              <li>Export and sharing capabilities</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">3. User Accounts</h2>
            <p className="text-muted-foreground mb-4">
              To use our services, you must create an account. You are responsible for:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li>Maintaining the confidentiality of your account</li>
              <li>All activities that occur under your account</li>
              <li>Providing accurate and complete information</li>
              <li>Notifying us of any unauthorized use</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">4. Payment and Credits</h2>
            <p className="text-muted-foreground mb-4">
              Our service operates on a credit-based system:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li>Credits are consumed when processing meetings</li>
              <li>Credits do not expire</li>
              <li>All sales are final - no refunds for unused credits</li>
              <li>Pricing may change with 30 days notice</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">5. Acceptable Use</h2>
            <p className="text-muted-foreground mb-4">
              You agree not to use our service for:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li>Illegal or unauthorized purposes</li>
              <li>Violating any laws or regulations</li>
              <li>Infringing on intellectual property rights</li>
              <li>Transmitting harmful or malicious content</li>
              <li>Attempting to gain unauthorized access</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">6. Intellectual Property</h2>
            <p className="text-muted-foreground">
              You retain ownership of your content. By using our service, you grant us a limited license 
              to process your content solely for the purpose of providing our services. We retain all 
              rights to our technology, software, and intellectual property.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">7. Limitation of Liability</h2>
            <p className="text-muted-foreground">
              StenifyAI shall not be liable for any indirect, incidental, special, consequential, or 
              punitive damages, including without limitation, loss of profits, data, use, goodwill, 
              or other intangible losses, resulting from your use of the service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">8. Termination</h2>
            <p className="text-muted-foreground">
              We may terminate or suspend your account immediately, without prior notice or liability, 
              for any reason whatsoever, including without limitation if you breach the Terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">9. Changes to Terms</h2>
            <p className="text-muted-foreground">
              We reserve the right to modify or replace these Terms at any time. If a revision is material, 
              we will try to provide at least 30 days notice prior to any new terms taking effect.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">10. Contact Information</h2>
            <p className="text-muted-foreground">
              If you have any questions about these Terms of Service, please contact us at{" "}
              <a href={`mailto:${BRAND.email}`} className="text-primary hover:underline">
                {BRAND.email}
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

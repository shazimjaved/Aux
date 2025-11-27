
import { Shield } from 'lucide-react';

export default function TermsOfServicePage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4 animated-gradient-text">
          Terms of Service
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Last Updated: {new Date().toLocaleDateString()}
        </p>
      </header>

      <div className="prose prose-invert max-w-none bg-card/50 p-8 rounded-lg animated-gradient-border">
        <div className="flex items-start gap-4 p-4 rounded-lg bg-red-900/30 border border-red-700/50 text-red-300">
            <Shield className="h-8 w-8 flex-shrink-0 mt-1" />
            <div>
                <h2 className="text-lg font-bold text-red-200 mt-0">Important Legal Notice</h2>
                <p className="text-red-300/90">
                    This content is a template and should not be considered a valid legal document. 
                    A qualified legal professional must draft your Terms of Service to ensure it is tailored to your
                    specific business operations, jurisdiction, and complies with all relevant laws.
                </p>
            </div>
        </div>
        
        <h2>1. Introduction & Acceptance of Terms</h2>
        <p>
            Welcome to Audio Exchange ("AUDEX," "we," "us," or "our"). These Terms of Service ("Terms") govern your access to and use of our website, services, and applications (collectively, the "Platform"). By accessing or using the Platform, you agree to be bound by these Terms and our <a href="/privacy-policy">Privacy Policy</a>. If you do not agree to these Terms, you may not use the Platform.
        </p>

        <h2>2. Account Registration and Security</h2>
        <p>
            To use many features of the Platform, you must register for an account. You agree to provide accurate, current, and complete information during the registration process and to update such information to keep it accurate and complete. You are responsible for safeguarding your password and for all activities that occur under your account. You must notify us immediately of any unauthorized use of your account.
        </p>

        <h2>3. The Platform: A Venue for Digital Collectibles</h2>
        <p>
            The Platform allows users to buy, sell, and trade digital assets linked to musical works ("Assets"). You acknowledge and agree that AUDEX is a venue and is not a party to any agreement between buyers and sellers of Assets. The value of these Assets is volatile and subject to market forces. We do not provide financial or investment advice. All trading decisions are your own, and you are responsible for assessing the risks.
        </p>

        <h2>4. Intellectual Property and Asset Ownership</h2>
        <p>
            When you create or list an Asset, you warrant that you have all necessary rights to the underlying music and artwork. The original artists and creators retain all intellectual property rights to their work. Purchasing an Asset grants you ownership of a unique, tokenized collectible. It does not grant you any copyright, commercial usage rights, or other intellectual property rights in the underlying music or art, unless explicitly stated otherwise in the Asset's metadata.
        </p>
        
        <h2>5. Prohibited Activities</h2>
        <p>
            You agree not to engage in, or assist any third party in engaging in, any of the following prohibited activities: (a) any form of market manipulation, such as wash trading or front-running; (b) using the platform for any illegal purpose, including money laundering or terrorist financing; (c) infringing on the intellectual property or other rights of others; (d) distributing malware, viruses, or other harmful code; (e) interfering with the proper functioning of the Platform.
        </p>

        <h2>6. Fees, Payments, and Royalties</h2>
        <p>
            Every transaction on the Platform is subject to a fee, which will be clearly displayed to you before you confirm the transaction. These fees support the platform and fund the royalty payments to artists. By conducting a transaction, you agree to pay all applicable fees. All payments are final and non-refundable except as required by law.
        </p>

        <h2>7. Disclaimers and Limitation of Liability</h2>
        <p>
            The Platform is provided on an "as is" and "as available" basis without any warranties of any kind. To the fullest extent permitted by law, AUDEX will not be liable for any direct, indirect, incidental, special, consequential, or exemplary damages, including but not limited to, damages for loss of profits, goodwill, use, data, or other intangible losses resulting from the use of the Platform.
        </p>

        <h2>8. Governing Law and Dispute Resolution</h2>
        <p>
            These Terms shall be governed by the laws of the jurisdiction in which our company is incorporated, without regard to its conflict of law provisions. Any dispute arising from these Terms will be resolved through binding arbitration, as detailed in our forthcoming dispute resolution policy.
        </p>
      </div>
    </div>
  );
}

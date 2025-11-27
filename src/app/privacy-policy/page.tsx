
import { Eye } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4 animated-gradient-text">
          Privacy Policy
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Last Updated: {new Date().toLocaleDateString()}
        </p>
      </header>

      <div className="prose prose-invert max-w-none bg-card/50 p-8 rounded-lg animated-gradient-border">
        <div className="flex items-start gap-4 p-4 rounded-lg bg-red-900/30 border border-red-700/50 text-red-300">
            <Eye className="h-8 w-8 flex-shrink-0 mt-1" />
            <div>
                <h2 className="text-lg font-bold text-red-200 mt-0">Important Legal Notice</h2>
                <p className="text-red-300/90">
                    This is a template Privacy Policy and is not legally binding. You must consult with a
                    legal professional to draft a policy that complies with regulations like GDPR, CCPA, and others
                    relevant to your users and business operations.
                </p>
            </div>
        </div>
        
        <h2>1. Information We Collect</h2>
        <p>
            We collect information you provide directly to us when you use our services. This includes information provided when you create an account, list a music asset, participate in any interactive features, or otherwise communicate with us. The types of information we may collect include your name, email address, wallet address, and any other information you choose to provide. We also automatically collect certain technical data, such as your IP address, browser type, and usage data about your interaction with our Platform.
        </p>

        <h2>2. How We Use Your Information</h2>
        <p>
            We use the information we collect for various purposes, including to:
            <ul>
                <li>Provide, maintain, and improve our Platform and services;</li>
                <li>Process transactions, send you related information, including confirmations and invoices;</li>
                <li>Respond to your comments, questions, and provide customer service;</li>
                <li>Communicate with you about products, services, offers, and events offered by AUDEX and others;</li>
                <li>Monitor and analyze trends, usage, and activities in connection with our Platform to improve user experience.</li>
            </ul>
        </p>

        <h2>3. How We Share Your Information</h2>
        <p>
            We may share your information with vendors, consultants, and other third-party service providers who need access to such information to carry out work on our behalf (e.g., payment processors, cloud hosting services). We may also share information in response to a request for information if we believe disclosure is in accordance with, or required by, any applicable law, regulation, or legal process. On-chain data, such as transaction details, is public by nature and may be visible to anyone.
        </p>

        <h2>4. Your Choices & Rights</h2>
        <p>
            You may review, update, or correct your account information at any time by logging into your account. If you wish to delete or deactivate your account, please contact us, but note that we may retain certain information as required by law or for legitimate business purposes. Depending on your jurisdiction, you may have additional rights, such as the right to access, rectify, or erase your personal data.
        </p>

        <h2>5. Data Security</h2>
        <p>
            We implement reasonable security measures designed to protect your information from loss, theft, misuse, and unauthorized access, disclosure, alteration, and destruction. However, no security system is impenetrable, and we cannot guarantee the absolute security of our systems.
        </p>
      </div>
    </div>
  );
}

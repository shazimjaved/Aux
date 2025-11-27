
import { Gavel } from 'lucide-react';

export default function SECCompliancePage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4 animated-gradient-text">
          Regulatory Approach
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Our Framework for a Compliant Digital Collectibles Marketplace
        </p>
      </header>

      <div className="prose prose-invert max-w-none bg-card/50 p-8 rounded-lg animated-gradient-border">
        <div className="flex items-start gap-4 p-4 rounded-lg bg-red-900/30 border border-red-700/50 text-red-300">
            <Gavel className="h-8 w-8 flex-shrink-0 mt-1" />
            <div>
                <h2 className="text-lg font-bold text-red-200 mt-0">CRITICAL LEGAL DISCLAIMER</h2>
                <p className="text-red-300/90">
                    The following content is for informational purposes only and constitutes a good-faith illustrative framework. It is **NOT legal advice** and does not constitute a definitive statement of legal compliance. The regulation of digital assets is complex and evolving. **You MUST consult with qualified securities counsel** to determine the legal status of the assets on your platform and ensure compliance with the SEC and other regulatory bodies.
                </p>
            </div>
        </div>
        
        <h2>Our Commitment to Innovation and Compliance</h2>
        <p>
            Audio Exchange (AUDEX) is committed to building a vibrant, sustainable, and compliant ecosystem for music creators and collectors. We respect the important role of regulatory frameworks in protecting consumers and ensuring market integrity. Our approach is proactive and founded on a good-faith interpretation of current laws, which we are constantly reviewing with our legal counsel.
        </p>
        
        <h2>Our Position: A Marketplace for Digital Collectibles</h2>
        <p>
           We have designed AUDEX as a marketplace for **digital collectibles**, not securities. The assets on our platform are analogous to other established collectibles markets, such as rare art, limited-edition vinyl records, or trading cards. The value of an AUDEX asset is intended to be derived from its verifiable rarity, its connection to an artist, its unique artwork, its cultural relevance, and the personal enjoyment and status that comes from owning it.
        </p>
         <p>
           AUDEX is **not a cryptocurrency exchange**. We do not facilitate the trading of general-purpose cryptocurrencies like Bitcoin or Ethereum. All transactions are related to specific, identifiable, and unique music-based digital assets.
        </p>

        <h2>Analyzing Our Framework Under the Howey Test</h2>
        <p>
            In the United States, the SEC often applies the "Howey Test" to determine if an asset qualifies as an "investment contract" and thus a security. An asset may be a security if it involves: 1) an investment of money, 2) in a common enterprise, 3) with a reasonable expectation of profits, 4) to be derived from the entrepreneurial or managerial efforts of others.
        </p>
        <p>
            Our framework is built to distinguish AUDEX assets from securities, particularly concerning the third and fourth prongs of the test. While collectors may hope their assets appreciate in value, we believe this appreciation is driven by organic market forces of supply and demand, fandom, and cultural trends—similar to the art world—not from the ongoing "entrepreneurial or managerial efforts" of AUDEX or the original artist after the asset's release. The artist's primary work is complete upon release; AUDEX provides the venue for trading, but does not actively manage the value of any specific asset.
        </p>

        <h2>Our Compliance-Focused Platform Design</h2>
        <p>
            To align with our position as a collectibles marketplace and mitigate regulatory risk, our platform strategy includes several key design choices, which are subject to ongoing legal review:
            <ul>
                <li>
                    <strong>Clear Language and Marketing:</strong> We are careful to use language that frames AUDEX as a platform for "collecting," "owning," and "trading" digital memorabilia. We avoid terms that imply "investing" for profit based on our or the artist's efforts.
                </li>
                <li>
                    <strong>Emphasis on Intrinsic Value:</strong> We highlight the inherent, non-monetary value of ownership—the ability to showcase a collection, the direct connection to an artist, and the enjoyment of the music and art itself.
                </li>
                 <li>
                    <strong>Fixed Royalty Structure:</strong> Artists receive a fixed, predetermined royalty from secondary sales, disclosed at the time of the initial sale. This is structured as a passive royalty right, similar to traditional music industry standards, not a variable share of ongoing platform profits or a dividend.
                </li>
                <li>
                    <strong>Robust KYC/AML Procedures:</strong> We are implementing industry-standard Know Your Customer (KYC) and Anti-Money Laundering (AML) procedures to promote a safe and transparent trading environment.
                </li>
            </ul>
        </p>
        
        <h2>User Acknowledgment and Responsibility</h2>
        <p>
            By using the AUDEX platform, you acknowledge that you have read our <a href="/terms-of-service">Terms of Service</a> and this compliance framework. You understand that the digital assets on this platform are collectibles with inherent risks and that their value can be volatile. You agree that you are responsible for complying with the laws of your jurisdiction and are not purchasing these assets with the primary expectation of profits derived from the managerial efforts of AUDEX or the artists.
        </p>
      </div>
    </div>
  );
}

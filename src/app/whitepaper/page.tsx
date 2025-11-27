
import { FileText, GanttChartSquare, Layers, Puzzle, Scaling, Sigma, FlaskConical, AlertTriangle, GitBranch } from 'lucide-react';

export default function WhitepaperPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-16">
      <header className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
          <span className="animated-gradient-text">AUDEX: A Decentralized Music Economy</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground">
          Whitepaper v1.0 | Last Updated: {new Date().toLocaleDateString()}
        </p>
      </header>

      <div className="prose prose-invert max-w-none bg-card/50 p-8 rounded-lg animated-gradient-border space-y-12">
        
        <section id="abstract">
          <h2 className="flex items-center gap-3"><FileText /> Abstract</h2>
          <p>
            The music industry, despite its cultural significance, remains fraught with inefficiencies, opacity in revenue distribution, and a disconnect between artist success and fan contribution. AUDEX (Audio Exchange) proposes a new economic paradigm built on blockchain principles and data-driven valuation. By tokenizing music master rights into tradable digital assets, AUDEX creates a liquid, transparent, and equitable marketplace. This paper outlines the architecture of this ecosystem, including our proprietary AUX Scoring algorithm for objective asset valuation, the dual-token system (VSD & VSD Lite) designed to incentivize participation, and a decentralized publishing framework that empowers artists. We present a model where music is not just consumed, but owned, and its value is determined by a transparent meritocracy of sound and market dynamics.
          </p>
        </section>

        <section id="introduction">
          <h2 className="flex items-center gap-3"><GanttChartSquare /> 1. Introduction</h2>
          <p>
            The mission of AUDEX is to fundamentally restructure the music industry by making it Transparent, Honest, Autonomous, and Technology-driven (T.H.A.T.). We envision a future where the value of music is recognized as a quantifiable asset class, where creators have direct control over their work, and where fans can become stakeholders in the music they love. This whitepaper details the philosophical underpinnings, economic model, and technical framework of the AUDEX platform.
          </p>
        </section>
        
        <section id="problem">
          <h2 className="flex items-center gap-3"><AlertTriangle /> 2. The Problem: An Industry Out of Tune</h2>
          <p>
            The legacy music industry is characterized by several critical flaws:
          </p>
          <ul>
            <li><strong>Opaque Royalty Chains:</strong> Revenue flows through a convoluted network of labels, publishers, and societies, with each step introducing delays and deductions that are often invisible to the original creator.</li>
            <li><strong>Illiquid Assets:</strong> An artist's master recording rights are immensely valuable but are largely illiquid, locked into long-term contracts that are difficult to sell or leverage.</li>
            <li><strong>Gatekeeper Economy:</strong> A handful of major players control the primary channels of distribution and promotion, creating a bottleneck that can stifle independent talent.</li>
            <li><strong>Passive Fandom:</strong> Fans are the lifeblood of the industry, yet their role is confined to consumption. They have no mechanism to share in the financial upside of the artists they help make successful.</li>
          </ul>
        </section>

        <section id="solution">
          <h2 className="flex items-center gap-3"><Puzzle /> 3. The AUDEX Solution: A Meritocracy of Sound</h2>
          <p>
            AUDEX addresses these issues through three core innovations:
          </p>
          
          <h3>3.1. Music Tokenization</h3>
          <p>Every master recording listed on AUDEX is cryptographically represented as a divisible set of 100 unique digital tokens. These tokens represent fractional ownership of the asset, creating a liquid secondary market where they can be bought, sold, and traded 24/7. This unlocks the value of an artist's catalog and allows for true price discovery driven by market demand.</p>
          
          <h3 className="flex items-center gap-3" id="aux-score-deep-dive"><Sigma /> 3.2. The AUX Score: Objective Valuation</h3>
          <p>To combat pure speculation and provide a baseline for valuation, we developed the AUX Score. This composite metric analyzes hundreds of data points across three pillars to generate an objective, quantifiable assessment of a music asset's intrinsic and market value.</p>
          <ul>
            <li><strong>Pillar I: Sonic DNA:</strong> An AI-driven analysis of the audio file's structural properties, including harmonic complexity, rhythmic innovation, and timbral uniqueness.</li>
            <li><strong>Pillar II: Cultural Resonance:</strong> A real-time measure of the asset's relevance, tracking genre trends, artist momentum on social media, and predictive virality signals.</li>
            <li><strong>Pillar III: Market Momentum:</strong> An analysis of on-platform trading activity, including trade velocity, order book depth, and holder distribution (HODL factor).</li>
          </ul>

          <h3 className="flex items-center gap-3"><Scaling /> 3.3. Decentralized Publishing & Royalties</h3>
          <p>Ownership of each token is immutably recorded on a public ledger. When an asset is traded on the secondary market, a smart contract automatically executes, collecting a fixed royalty fee that is distributed directly to the artist's wallet. This process is transparent, instantaneous, and removes the need for traditional intermediaries.</p>
        </section>

        <section id="tokenomics">
          <h2 className="flex items-center gap-3"><Layers /> 4. The Token Ecosystem: VSD & VSD Lite</h2>
          <p>
            The AUDEX economy is powered by a dual-token system to balance utility and governance.
          </p>
          <ul>
            <li><strong>VSD (Vision Sound Dollar):</strong> The primary governance and staking token of the broader VSD Network. Ownership of VSD grants voting rights on major platform-wide decisions, such as changes to the royalty structure or the AUX Score algorithm. VSD can be staked to earn a yield from platform fees.</li>
            <li><strong>VSD Lite:</strong> An in-platform rewards and utility token. Users earn VSD Lite for activities that benefit the ecosystem, such as regularly voting on the radio charts or discovering new artists who later become successful. It is used to pay for specific platform actions like proposing P2P trades. In future iterations, VSD Lite will be convertible to VSD at a fixed rate, providing a direct bridge between user engagement and governance.</li>
          </ul>
        </section>

         <section id="architecture">
          <h2 className="flex items-center gap-3"><GitBranch /> 5. Technical Architecture</h2>
          <p>AUDEX is built on a hybrid architecture that leverages the speed of centralized systems for user experience and the security of decentralized systems for value transfer.</p>
          <ul>
              <li><strong>Frontend:</strong> A Next.js application provides a dynamic and responsive user interface.</li>
              <li><strong>Backend & Database:</strong> Google Firebase (Firestore and Auth) is used for rapid, scalable data management, user authentication, and real-time updates.</li>
              <li><strong>AI & Data Analysis:</strong> Google's Genkit and other machine learning models power the AI-driven features, including the AUX Score, metadata generation, and sentiment analysis.</li>
              <li><strong>Ledger Technology:</strong> While the current version uses Firestore for a public transaction log, the architecture is designed for future migration to a dedicated L2 blockchain for fully decentralized asset ownership and trading.</li>
          </ul>
        </section>

        <section id="roadmap">
          <h2 className="flex items-center gap-3"><FlaskConical /> 6. Roadmap</h2>
          <dl>
            <dt>Phase 1 (Complete)</dt>
            <dd>Launch of the AUDEX Marketplace, ND Radio integration, core trading functionalities, and the initial version of the AUX Score.</dd>
            <dt>Phase 2 (In Progress)</dt>
            <dd>Implementation of the VSD Lite rewards system, launch of the P2P exchange for direct user trades, and expansion of the AI-powered VORTEX visualizer.</dd>
            <dt>Phase 3</dt>
            <dd>Introduction of NFT Albums, artist-specific DAOs for governance, and the ability to stake VSD tokens.</dd>
            <dt>Phase 4</dt>
            <dd>Migration of asset ownership and trading to a dedicated L2 blockchain, achieving full decentralization of the core economy.</dd>
          </dl>
        </section>

        <section id="disclaimer">
          <h2 className="flex items-center gap-3"><AlertTriangle /> 7. Disclaimer</h2>
          <p>This whitepaper is for informational purposes only and does not constitute an offer to sell, a solicitation of an offer to buy, or a recommendation of any security or any other product or service. The assets described herein are digital collectibles and involve a high degree of risk. The value of these assets is volatile and can go down as well as up. You should not invest more than you can afford to lose. Please consult with your financial advisor before making any investment decisions.</p>
        </section>
        
      </div>
    </div>
  );
}


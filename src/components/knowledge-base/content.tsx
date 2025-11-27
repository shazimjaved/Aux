
'use client';

import { FileText, BookOpen, HelpCircle, Link as LinkIcon, Code } from 'lucide-react';

export function KnowledgeBaseContent() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4 animated-gradient-text">
          AUDEX Knowledge Base & Resource Center
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Your comprehensive guide to the AUDEX platform, the new music economy, and the technology that powers it.
          Last updated: {new Date().toISOString()}
        </p>
      </header>

      <div className="prose prose-invert max-w-none bg-card/50 p-8 rounded-lg animated-gradient-border space-y-12">
        
        <section id="introduction">
          <h2>1. Introduction: The IMG Mission</h2>
          <p>
            AUDEX (Audio Exchange) and its sister companies operate under the parent entity, IMG. The singular mission of IMG is to **"Make the music industry T.H.A.T."** - an acronym for **Transparent, Honest, Autonomous, Technology.**
          </p>
          <p>
            AUDEX is the primary vehicle for this mission. It is a revolutionary marketplace that transforms music into tradable digital assets, designed to rectify the inefficiencies and inequalities of the traditional music industry. It is a fusion of a stock exchange, a music discovery platform, and an artist empowerment tool. We are creating a new economy around music where fans can invest in artists and songs they believe in, and artists gain a novel, transparent revenue stream from their creative work.
          </p>
        </section>

        <section id="for-users">
          <h2>2. For Users & Collectors</h2>
          <h3>2.1. The Marketplace & Trading</h3>
            <p>The marketplace is the central hub for discovering and acquiring music assets. It fetches and displays all assets directly from the `/audexAssets` collection in Firestore. Users can browse, search by title, artist, or tag, and filter assets by genre or sort them by criteria like price and release date.</p>
            <ul>
              <li><strong>Asset Detail Pages:</strong> Each music asset has a dedicated page with core info, market data (price, 24h change), a price chart from the `/transactions` collection, and a live order book.</li>
              <li><strong>AI Sentiment (Hype Meter):</strong> An AI-powered analysis of an asset's market sentiment, providing a "Hype Score" and a brief analysis.</li>
               <li><strong>Trading:</strong> Users can place 'Market' and 'Limit' orders. The `/p2p` exchange page allows for direct, peer-to-peer trade proposals.</li>
            </ul>
          <h3>2.2. ND Radio & The Charts</h3>
            <p>ND Radio is the data engine of AUDEX. Listener engagement directly powers the charts and influences asset performance.</p>
            <ul>
                <li><strong>Live Data:</strong> The `/charts` and `/nd-radio` pages feature a 'Now Playing' card that cross-references the live radio feed with the AUDEX database to see if a track is a registered asset.</li>
                <li><strong>Live Charts:</strong> The "Most Played" and "Trending Now" charts on the radio page are powered by live data from Firestore, ordering assets by the `plays` and `trendingScore` fields respectively.</li>
                <li><strong>Voting System:</strong> The floating radio player allows logged-in users to vote songs up or down. These votes are designed to influence a future 'Top 40' community chart, creating a feedback loop between listeners and market value.</li>
            </ul>
        </section>

        <section id="for-artists">
          <h2>3. For Artists & Creators</h2>
            <p>AUDEX provides a suite of tools for artists to take control of their music's value.</p>
            <ul>
                <li><strong>Listing Music:</strong> The "List Music" page allows artists to tokenize their songs, creating a new entry in the `/audexAssets` collection.</li>
                <li><strong>AI-Powered Tools:</strong> To help create compelling listings, AUDEX provides AI tools to generate song descriptions, tags, and unique album artwork.</li>
                <li><strong>VORTEX Visualizer:</strong> Every asset gets a unique, AI-generated audio-reactive experience via the "Launch VORTEX" button on its detail page.</li>
                <li><strong>Artist Dashboard:</strong> A command center at `/dashboard/artist` for artists to view their listed assets, track simulated earnings, and see listener metrics.</li>
            </ul>
        </section>

        <section id="resource-center">
            <h2 className="flex items-center gap-3"><BookOpen className="h-7 w-7" /> Educational Resource Center</h2>
            <p>Understanding the technology behind AUDEX can enhance your experience. Here are some surface-level explanations of key concepts.</p>

            <h3>What is a Blockchain?</h3>
            <p>
                A blockchain is a decentralized, immutable digital ledger. Think of it as a shared, unchangeable notebook that is duplicated and spread across a network of computers. When a new transaction (a "block") occurs, it's added to the chain, and every copy of the notebook updates. This makes it incredibly secure and transparent because changing a record would require changing it on a majority of the computers in the network simultaneously.
            </p>

            <h3>What is an NFT (Non-Fungible Token)?</h3>
            <p>
                An NFT is a unique digital certificate of ownership stored on a blockchain. "Non-fungible" means it's one-of-a-kind and cannot be replaced with something else. For example, a Bitcoin is fungible—you can trade one for another, and you'll have the exact same thing. A one-of-a-kind painting, however, is non-fungible. An NFT works the same way for digital items. On AUDEX, each music asset is represented as a unique collectible, similar in concept to an NFT.
            </p>

            <h3>What are ERC-20 Tokens?</h3>
            <p>
                ERC-20 is a technical standard used for creating fungible tokens on the Ethereum blockchain. Think of it as a template or a set of rules that developers follow, which ensures the tokens they create are compatible with other tokens, wallets, and exchanges on the network. While AUDEX uses a centralized database (Firestore) for speed and simplicity in this demo, a fully decentralized version would likely use an ERC-20 token (like VSD) for its currency and an NFT standard (like ERC-721) for the music assets themselves.
            </p>
        </section>
        
        <section id="faq">
          <h2 className="flex items-center gap-3"><HelpCircle className="h-7 w-7" /> Frequently Asked Questions (FAQ)</h2>
          
          <h4>Is AUDEX a cryptocurrency exchange?</h4>
          <p>No. AUDEX is a marketplace for digital collectibles. While it uses concepts from financial markets, its primary focus is on the buying and selling of unique music assets, not general-purpose cryptocurrencies.</p>

          <h4>How is the price of a music asset determined?</h4>
          <p>The price is determined by open market dynamics: supply and demand. What other collectors are willing to pay (bids) and what current owners are willing to sell for (asks). The AUX Score provides a data-driven valuation to help inform traders, but the market ultimately sets the price.</p>
          
          <h4>What are VSD and VSD Lite?</h4>
          <p>VSD is the primary token for the VSD Network (a fictional partner network). VSD Lite is a rewards token earned within the AUDEX platform for activities like charting on ND Radio. In a future version, VSD Lite could be convertible to the main VSD token.</p>
          
          <h4>How do artists make money?</h4>
          <p>Artists earn from the initial sale of their 100 tokenized shares. The platform is designed to also give artists a percentage of every subsequent peer-to-peer trade of their asset tokens on the secondary market, creating a long-term revenue stream.</p>
        </section>

        <section id="references">
          <h2 className="flex items-center gap-3"><LinkIcon className="h-7 w-7" /> Third-Party References</h2>
          <p>For those who wish to dive deeper, here are some useful external resources. These links are provided for educational purposes only.</p>
           <ul>
                <li><a href="https://ethereum.org/en/what-is-ethereum/" target="_blank" rel="noopener noreferrer">What is Ethereum?</a> - An introduction to the leading blockchain for smart contracts and NFTs.</li>
                <li><a href="https://ethereum.org/en/nft/" target="_blank" rel="noopener noreferrer">NFTs Explained by the Ethereum Foundation</a> - A detailed breakdown of Non-Fungible Tokens.</li>
                <li><a href="https://www.coinbase.com/learn/crypto-basics/what-is-a-dao" target="_blank" rel="noopener noreferrer">What is a DAO?</a> - An article explaining Decentralized Autonomous Organizations.</li>
            </ul>
        </section>

        <section id="tech-stack">
            <h2 className="flex items-center gap-3"><Code className="h-7 w-7" /> Platform Technology</h2>
            <p>The AUDEX platform is built on a modern tech stack: Next.js with the App Router, React with TypeScript, Tailwind CSS for styling, and ShadCN for UI components. Firebase (Firestore and Auth) serves as the backend. Generative AI features are powered by Google's Genkit.</p>
        </section>

      </div>
    </div>
  );
}

# 🎵 AUDEX - Music Tokenization Platform

<div align="center">

![AUDEX Logo](https://img.shields.io/badge/AUDEX-Music%20Tokenization-purple?style=for-the-badge&logo=music)

**Tokenize Your Music. Own Your Publishing.**

[![Next.js](https://img.shields.io/badge/Next.js-15.3-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![Firebase](https://img.shields.io/badge/Firebase-11.9-orange?style=flat-square&logo=firebase)](https://firebase.google.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)

[Explore Demo](#) · [View Documentation](#) · [Report Bug](#issues) · [Request Feature](#issues)

</div>

## 📖 About

AUDEX is a revolutionary platform that transforms music into tradable digital assets. Built for artists, fans, and collectors, it enables:

- **Music Tokenization**: Convert any song into 100 tradable digital tokens
- **NFT Albums**: Bundle tokenized songs with exclusive content into collectible NFTs
- **Decentralized Publishing**: Take control of your music's value and publishing rights
- **Marketplace**: Buy, sell, and trade music tokens in a vibrant community

## ✨ Key Features

### 🎼 For Artists
- **Tokenize Your Songs**: Split your music into 100 tradable tokens
- **Create NFT Albums**: Package songs, artwork, and exclusive content
- **Earn Royalties**: Generate revenue from initial sales and secondary trades
- **Manage Publishing**: Complete control over your digital catalog

### 🎧 For Fans & Collectors
- **Invest in Music**: Buy tokens from your favorite artists
- **Trade Assets**: Build a portfolio of music investments
- **Exclusive Content**: Access limited edition NFT albums and perks
- **Community**: Connect with artists and other collectors

### 🛠 Platform Features
- **Multi-Role Dashboards**: Artist, Fan, and Collector interfaces
- **Admin Panel**: Comprehensive platform management
- **P2P Trading**: Direct peer-to-peer token exchanges
- **Analytics**: Real-time market data and insights
- **Radio Integration**: ND Radio streaming platform
- **Cold Storage**: Secure asset management

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- npm or yarn
- Firebase project (for deployment)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/shazimjaved/Audex-music-tokenization.git
   cd Audex-music-tokenization
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your Firebase and API keys
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:9002](http://localhost:9002)

## 🛠 Tech Stack

### Frontend
- **Next.js 15.3** - React framework with App Router
- **TypeScript 5** - Type-safe development
- **Tailwind CSS 3.4** - Utility-first styling
- **Radix UI** - Accessible component library
- **Framer Motion** - Smooth animations
- **Lucide React** - Beautiful icons

### Backend & Services
- **Firebase 11.9** - Authentication, Database, Hosting
- **Genkit AI** - AI-powered features
- **React Hook Form** - Form management
- **Zod** - Schema validation

### Development Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Patch Package** - Dependency patching

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── admin/             # Admin dashboard
│   ├── dashboard/         # User dashboards (artist/fan/collector)
│   ├── marketplace/       # Token marketplace
│   ├── p2p/              # Peer-to-peer trading
│   └── ...
├── components/            # Reusable UI components
├── firebase/             # Firebase configuration
├── ai/                   # AI-powered features
└── lib/                  # Utility functions
```

## 🔧 Available Scripts

```bash
# Development
npm run dev              # Start development server on port 9002
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint
npm run typecheck        # Run TypeScript type checking

# AI Features
npm run genkit:dev       # Start Genkit development server
npm run genkit:watch     # Start Genkit with file watching
```

## 🌐 Deployment

### Firebase Hosting
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Build the project: `npm run build`
3. Deploy: `firebase deploy`

### Environment Variables
Create `.env.local` with:
```env
FIREBASE_API_KEY=your_api_key
FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_STORAGE_BUCKET=your_project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=your_sender_id
FIREBASE_APP_ID=your_app_id
GENKIT_API_KEY=your_genkit_key
```

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Firebase team for the excellent backend services
- Next.js team for the amazing framework
- Radix UI for accessible components
- All our early users and testers

## 📞 Contact

- **Project Link**: [https://github.com/shazimjaved/Audex-music-tokenization](https://github.com/shazimjaved/Audex-music-tokenization)
- **Issues**: [https://github.com/shazimjaved/Audex-music-tokenization/issues](https://github.com/shazimjaved/Audex-music-tokenization/issues)

---

<div align="center">

**⭐ Star this repository if it helped you!**

Made with ❤️ by the AUDEX Team

---

*Note: This repository was prepared for GitHub deployment by a development contractor hired to resolve technical issues and deployment challenges.*

</div>

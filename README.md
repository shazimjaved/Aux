# 🎵 AUDEX - Music Tokenization Platform

<div align="center">

![AUDEX Logo](https://img.shields.io/badge/AUDEX-Music%20Tokenization-purple?style=for-the-badge&logo=music)

**Tokenize Your Music. Own Your Publishing.**

[![Next.js](https://img.shields.io/badge/Next.js-15.3-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![Firebase](https://img.shields.io/badge/Firebase-11.9-orange?style=flat-square&logo=firebase)](https://firebase.google.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)

[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/shazimjaved/Audex-music-tokenization?style=social)](https://github.com/shazimjaved/Audex-music-tokenization)

</div>

## 📖 Project Overview

**AUDEX** is a cutting-edge Web3 music platform that revolutionizes how artists and fans interact with music. By leveraging blockchain technology, AUDEX enables artists to tokenize their songs into tradable digital assets, while fans can invest in, trade, and collect music tokens from their favorite artists.

### 🎯 Core Mission
Transform music from a consumable product into an investable asset, creating a decentralized ecosystem where artists retain control over their work and fans can participate in the success of the music they love.

## ✨ Key Features

### 🎼 For Artists
- **🪙 Tokenize Songs**: Convert any song into exactly 100 tradable digital tokens
- **🎨 Create NFT Albums**: Bundle tokenized songs with exclusive artwork, behind-the-scenes content, and special perks
- **💰 Earn Royalties**: Generate revenue from initial token sales and ongoing secondary market trades
- **🎛️ Publishing Control**: Maintain complete ownership and control over your music's value and distribution rights

### 🎧 For Fans & Collectors
- **📈 Invest in Music**: Purchase tokens from your favorite artists and build a diversified music portfolio
- **🔄 Trade Tokens**: Buy, sell, and trade music tokens in a vibrant peer-to-peer marketplace
- **🎁 Exclusive Content**: Access limited-edition NFT albums, exclusive tracks, and artist perks
- **🌟 Community Engagement**: Connect directly with artists and fellow collectors in a dedicated ecosystem

### 🛠 Platform Features
- **📊 Multi-Role Dashboards**: Specialized interfaces for Artists, Fans, and Collectors
- **🔧 Admin Panel**: Comprehensive platform management and oversight tools
- **🤝 P2P Trading**: Direct peer-to-peer token exchanges with smart contract security
- **📈 Real-Time Analytics**: Market data, price trends, and investment insights
- **📻 ND Radio Integration**: Streaming platform featuring tokenized music
- **🔒 Cold Storage**: Secure asset management and wallet integration

## 🏗️ Technology Stack

### Frontend Technologies
- **🚀 Next.js 15.3** - React framework with App Router for optimal performance
- **📘 TypeScript 5** - Type-safe development with enhanced code quality
- **🎨 Tailwind CSS 3.4** - Utility-first CSS framework for rapid UI development
- **🧩 Radix UI** - Accessible, unstyled component library for inclusive design
- **🎬 Framer Motion** - Production-ready motion library for smooth animations
- **🎯 Lucide React** - Beautifully crafted icon system for modern interfaces

### Backend & Services
- **🔥 Firebase 11.9** - Comprehensive backend solution including:
  - Authentication for secure user management
  - Firestore for real-time database operations
  - Hosting for scalable deployment
- **🤖 Genkit AI** - AI-powered features for enhanced user experience
- **📝 React Hook Form + Zod** - Robust form management with schema validation

### Development Tools
- **🔍 ESLint** - Code quality and consistency enforcement
- **⚡ PostCSS** - CSS processing and optimization
- **🔧 Patch Package** - Dependency patching for custom modifications

## �️ Database Architecture

### Firestore Data Model
AUDEX utilizes a sophisticated Firestore database structure with strict security rules:

```
/users/{userId}
├── Profile information and authentication data
├── /audexAssets/{assetId}
│   ├── Tokenized music assets (100 tokens per song)
│   ├── Metadata and artwork
│   └── Ownership and pricing information
│
/audexAssets/{assetId}/orders/{orderId}
├── Trading marketplace orders
├── Buy/sell orders with pricing
└── Transaction history and status
```

### Security Features
- **🔐 Ownership-Based Access**: Users can only access their own assets
- **🛡️ Authentication Required**: All operations require user authentication
- **📋 Public Order Books**: Market transparency with publicly readable trading data
- **✅ Role-Based Permissions**: Different access levels for artists, fans, and admins

## 🚀 Installation & Setup

### Prerequisites
Ensure you have the following installed:
- **Node.js 20+** - JavaScript runtime environment
- **npm or yarn** - Package manager
- **Git** - Version control
- **Firebase Account** - For backend services and deployment

### Step-by-Step Installation

#### 1. Clone the Repository
```bash
git clone https://github.com/shazimjaved/Audex-music-tokenization.git
cd Audex-music-tokenization
```

#### 2. Install Dependencies
```bash
npm install
```

#### 3. Environment Configuration
```bash
cp .env.example .env.local
```

Edit `.env.local` with your Firebase configuration:
```env
FIREBASE_API_KEY=your_firebase_api_key
FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_STORAGE_BUCKET=your_project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=your_sender_id
FIREBASE_APP_ID=your_firebase_app_id
GENKIT_API_KEY=your_genkit_api_key
```

#### 4. Start Development Server
```bash
npm run dev
```

#### 5. Access the Application
Open your browser and navigate to:
**🌐 http://localhost:9002**

### Available Scripts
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

## � Platform Usage Guide

### 🎼 For Artists
1. **Create Account**: Sign up and verify your artist profile
2. **Upload Music**: Add your songs and metadata to the platform
3. **Tokenize Assets**: Convert each song into 100 tradable tokens
4. **Set Pricing**: Determine initial token prices and royalty percentages
5. **Create NFT Albums**: Bundle tokens with exclusive content
6. **Monitor Performance**: Track sales, royalties, and market activity
7. **Engage Community**: Connect with fans and collectors

### 🎧 For Fans & Collectors
1. **Browse Marketplace**: Discover new artists and investment opportunities
2. **Purchase Tokens**: Buy music tokens from favorite artists
3. **Build Portfolio**: Diversify your music investment collection
4. **Trade Tokens**: Participate in the peer-to-peer marketplace
5. **Access Exclusive Content**: Unlock NFT albums and artist perks
6. **Track Investments**: Monitor portfolio performance and market trends
7. **Join Community**: Engage with artists and fellow collectors

### 🔧 For Administrators
1. **Platform Oversight**: Monitor all platform activities and transactions
2. **User Management**: Manage artist verifications and user accounts
3. **Content Moderation**: Review and approve uploaded content
4. **Market Analytics**: Analyze platform-wide trading data and trends
5. **Security Management**: Ensure platform security and compliance
6. **Support Operations**: Handle user issues and platform maintenance

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── admin/             # Admin dashboard and management
│   ├── dashboard/         # Multi-role user dashboards
│   ├── marketplace/       # Token trading marketplace
│   ├── p2p/              # Peer-to-peer trading interface
│   ├── nd-radio/         # Streaming integration
│   └── cold-storage/     # Secure asset management
├── components/            # Reusable UI components (85+ files)
├── firebase/             # Firebase configuration and providers
├── ai/                   # AI-powered features with Genkit
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions and helpers
├── context/              # React context providers
└── middleware.ts         # Next.js middleware for auth
```

## 🌐 Deployment

### Firebase Hosting Deployment
1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Build for Production**
   ```bash
   npm run build
   ```

3. **Deploy to Firebase**
   ```bash
   firebase deploy
   ```

### Production Environment
Ensure all environment variables are properly configured in your Firebase project settings before deployment.

## 🤝 Contributing & Collaboration

### Educational Project Notice
This project serves as an educational demonstration of Web3 music tokenization concepts and modern web development practices. It showcases:

- Next.js 15 with App Router
- Firebase integration
- TypeScript best practices
- Modern UI/UX design patterns
- Database security modeling

### How to Contribute
We welcome contributions that enhance the platform's functionality and educational value:

1. **Fork the Repository**
   ```bash
   git fork https://github.com/shazimjaved/Audex-music-tokenization
   ```

2. **Create Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make Changes**
   - Follow existing code style and patterns
   - Add appropriate tests
   - Update documentation

4. **Submit Pull Request**
   - Provide clear description of changes
   - Reference any relevant issues

### Contribution Guidelines
- Maintain code consistency with existing patterns
- Ensure TypeScript types are properly defined
- Follow accessibility best practices
- Test thoroughly before submitting

## � License & Terms

### License
This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for complete details.

### Usage Terms
- **Educational Use**: Perfect for learning Web3 and modern web development
- **Portfolio Projects**: Excellent addition to developer portfolios
- **Commercial Adaptation**: License permits commercial use with attribution
- **Modification**: Free to modify and extend for specific needs

### Attribution
When using or adapting this project, please include appropriate attribution to the original AUDEX project and contributors.

## 🙏 Acknowledgments

- **Firebase Team** - Excellent backend services and documentation
- **Next.js Team** - Amazing React framework and tooling
- **Radix UI** - Accessible component foundation
- **Vercel** - Deployment platform and Next.js development
- **Open Source Community** - Inspiration and collaboration

## 📞 Support & Contact

- **🐛 Report Issues**: [GitHub Issues](https://github.com/shazimjaved/Audex-music-tokenization/issues)
- **💡 Feature Requests**: [GitHub Discussions](https://github.com/shazimjaved/Audex-music-tokenization/discussions)
- **📧 Direct Contact**: Through GitHub repository

---

<div align="center">

## 🌟 Thank You for Exploring AUDEX!

**Tokenize Your Music. Own Your Publishing.**

[⭐ Star This Repository](https://github.com/shazimjaved/Audex-music-tokenization) | [🚀 Get Started](#-installation--setup) | [📖 View Demo](#)

Made with ❤️ for the Music & Web3 Community

---

*This project demonstrates the intersection of music, blockchain technology, and modern web development. Perfect for developers interested in Web3, music tech, or full-stack applications.*

</div>

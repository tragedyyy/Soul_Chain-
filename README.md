# 🔮 SoulChain - Discover Your Crypto Soul

A mystical, engaging decentralized application that allows users to connect their crypto wallet, scan it across 10 leading blockchains, and receive a numerology-based NFT minted on Base network.

## ✨ Features

- 🔗 **Wallet Connection** - Seamless wallet connection using RainbowKit (supports MetaMask, Coinbase Wallet, etc.)
- 🔍 **Multi-Chain Scanning** - Scans wallet address across 10 blockchains:
  - Ethereum
  - Base
  - Polygon
  - Arbitrum
  - Optimism
  - BSC
  - Avalanche
  - zkSync
  - Fantom
  - Somnia
- 🔢 **Numerology Calculation** - Calculates your unique soul number based on wallet address
- 🎨 **Mystical NFT Card** - Beautiful animated NFT preview with generative visual effects
- 🪙 **NFT Minting** - Mint your soul NFT on Base network

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- WalletConnect Project ID (get it from [cloud.walletconnect.com](https://cloud.walletconnect.com))

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd Soul_Chain-
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file:
```bash
cp .env.local.example .env.local
```

4. Add your WalletConnect Project ID to `.env.local`:
```
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id_here
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Wallet Integration**: Wagmi + RainbowKit
- **Blockchain Interaction**: viem
- **Animations**: Framer Motion
- **3D Background**: Three.js (LiquidEther)

## 📁 Project Structure

```
/app
  /api
    /numerology
      route.ts          # Numerology calculation API
  /connect
    page.tsx            # Wallet connection & scanning
  /soul
    page.tsx            # NFT preview & minting
  layout.tsx            # Root layout with providers
  page.tsx              # Landing page
  providers.tsx         # RainbowKit & Wagmi providers
  globals.css           # Global styles

/components
  AnimatedBackground.tsx  # LiquidEther background component
  WalletConnectButton.tsx # Custom wallet connect button
  NumerologyCard.tsx      # NFT preview card component
```

## 🎨 Design

- **Style**: Playful, mystical, cartoon-inspired (Lisa Frank meets Web3 mysticism)
- **Color Palette**: Deep purples, electric blues, neon pinks with glowing accents
- **Typography**: Rounded, friendly sans-serif fonts (Comic Neue, Poppins)
- **Animations**: Smooth hover effects, floating particles, gentle pulsing

## 🔮 How It Works

1. **Connect Wallet** - User connects their crypto wallet
2. **Scan Wallet** - System scans wallet address across 10 blockchains
3. **Calculate Numerology** - Wallet address is converted to a numerology number (1-99)
4. **Preview NFT** - Beautiful animated card shows your soul number and meaning
5. **Mint NFT** - Mint your unique soul NFT on Base network

## 📝 Numerology Calculation

The numerology is calculated by:
1. Converting each character of the wallet address (excluding '0x') to a number
2. Letters: a=1, b=2, ..., z=26 (case-insensitive)
3. Numbers: 0-9 remain as-is
4. Summing all values and reducing to a two-digit number (1-99)
5. Each number has a unique mystical meaning

## 🚧 TODO

- [ ] Implement actual blockchain scanning (currently simulated)
- [ ] Add smart contract integration for NFT minting
- [ ] Implement actual NFT metadata generation
- [ ] Add transaction status tracking
- [ ] Add network switching to Base
- [ ] Add error handling and retry logic
- [ ] Add loading states and progress indicators

## 📄 License

MIT

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

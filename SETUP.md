# 🚀 Quick Setup Guide

## Prerequisites

1. **Node.js 18+** installed
2. **WalletConnect Project ID** - Get it from [cloud.walletconnect.com](https://cloud.walletconnect.com)

## Installation Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create `.env.local` file:**
   ```bash
   cp .env.local.example .env.local
   ```

3. **Add your WalletConnect Project ID:**
   Open `.env.local` and replace `YOUR_PROJECT_ID` with your actual WalletConnect Project ID:
   ```
   NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_actual_project_id_here
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 How to Get WalletConnect Project ID

1. Go to [https://cloud.walletconnect.com](https://cloud.walletconnect.com)
2. Sign up or log in
3. Create a new project
4. Copy your Project ID
5. Paste it into `.env.local`

## 📝 Project Structure

```
/app
  /api/numerology/route.ts    # Numerology calculation API
  /connect/page.tsx            # Wallet connection page
  /soul/page.tsx                # NFT preview & minting page
  layout.tsx                    # Root layout
  page.tsx                      # Landing page
  providers.tsx                 # Web3 providers

/components
  AnimatedBackground.tsx        # LiquidEther background
  WalletConnectButton.tsx       # Wallet connect button
  NumerologyCard.tsx            # NFT preview card
```

## 🔧 Troubleshooting

### WalletConnect Error
If you see "YOUR_PROJECT_ID" error, make sure:
- `.env.local` file exists
- `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` is set correctly
- Restart the dev server after changing `.env.local`

### Build Errors
If you encounter build errors:
```bash
rm -rf node_modules .next
npm install
npm run dev
```

## 🎨 Customization

- **Colors**: Edit `tailwind.config.js` to change color palette
- **Chains**: Add/remove chains in `app/providers.tsx`
- **Numerology Meanings**: Edit `app/api/numerology/route.ts`

## 🚧 Next Steps

1. Implement actual blockchain scanning (currently simulated)
2. Add smart contract ABI and address for NFT minting
3. Implement network switching to Base
4. Add transaction status tracking
5. Deploy to Vercel or your preferred hosting


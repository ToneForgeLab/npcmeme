# $NPC Meme Token Website

A meme-style website for the $NPC token on Solana blockchain.

## Features

- 🎨 Ultra meme-style design with animations
- 📊 Real-time market cap and holders count
- 💰 Token price display
- 🔗 Contract address with copy functionality
- 🚀 Quick links to Pump.fun, Solscan, and Jupiter
- 🎯 Optimized for Pump.fun tokens

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Copy the image to the public folder:
```bash
mkdir -p public/assets
# Copy your image to public/assets/image-fe24dafa-0701-4eff-b417-369d36488725.png
```

3. (Optional) Configure API keys and RPC:
Create a `.env.local` file:
```
# Optional: Birdeye API key for better data
BIRDEYE_API_KEY=your_api_key_here

# Optional: Custom Solana RPC endpoint (recommended for better performance)
# RPC主要用于获取holders数量，价格数据会优先使用Jupiter和DexScreener API
SOLANA_RPC=https://api.mainnet-beta.solana.com
```

**关于RPC：**
- 价格数据会优先从Jupiter和DexScreener API获取，**不需要RPC**
- RPC主要用于获取holders（持有者）数量
- 如果使用免费的公共RPC，可能会遇到速率限制
- 建议使用付费RPC服务（如Helius、QuickNode）以获得更好的性能

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Token Information

- **Ticker**: $NPC
- **Contract Address**: 8R5rAQ8quyVhifUyy9QBMLh3c3RGagi8nSqS4svNpump
- **Blockchain**: Solana
- **Platform**: Pump.fun

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- TailwindCSS
- Solana Web3.js

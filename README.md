# Catchr - Monad Games ID Integration

A hand-gesture controlled coin-catching game integrated with Monad Games ID for blockchain-based identity and leaderboards.

## 🎮 Game Features

- **Hand-gesture controls**: Move your mouse/finger to control the hand cursor
- **Coin collection**: Catch falling coins to earn points  
- **Obstacle avoidance**: Avoid bombs and other obstacles
- **Blockchain integration**: Connect wallet and register with Monad Games ID
- **Cross-game leaderboards**: Compete across all Monad Games ID integrated games

## 🔗 Blockchain Integration

- **Network**: Monad Testnet
- **RPC**: https://testnet1.monad.xyz
- **Chain ID**: 41454
- **Target Contract**: 0xceCBFF203C8B6044F52CE23D914A1bfD997541A4
- **Authentication**: Privy wallet integration

## 🚀 Deployment

### Vercel Deployment

1. Clone this repository
2. Set environment variables in Vercel:
   - `VITE_PRIVY_APP_ID`: Your Privy app ID
   - `DATABASE_URL`: PostgreSQL database URL (optional)
   - `MONAD_RPC_URL`: https://testnet1.monad.xyz
   - `GAME_CONTRACT_ADDRESS`: 0xceCBFF203C8B6044F52CE23D914A1bfD997541A4

3. Deploy to Vercel:
   ```bash
   vercel --prod
   ```

### Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your values
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

## 🎯 Monad Games ID Registration

Once deployed, register your game with Monad Games ID:

1. Visit the Monad testnet explorer: https://testnet.monadexplorer.com/
2. Connect your wallet to the deployed game
3. Complete the game registration process
4. Submit scores to the blockchain for cross-game leaderboards

## 🛠 Tech Stack

- **Frontend**: React + TypeScript + Vite
- **Backend**: Express.js + TypeScript
- **Styling**: Tailwind CSS + Radix UI
- **Blockchain**: Ethers.js + Viem
- **Authentication**: Privy
- **Database**: PostgreSQL + Drizzle ORM
- **Deployment**: Vercel

## 📁 Project Structure

```
├── client/          # React frontend
├── server/          # Express.js backend  
├── shared/          # Shared types and schemas
├── public/          # Static assets (sounds, sprites, etc.)
└── vercel.json      # Vercel deployment config
```

## 🎵 Game Assets

The game includes:
- Sound effects for gameplay
- Sprite graphics for coins, hand cursor, obstacles
- 3D models and textures
- Font assets (Inter)

## 🔐 Environment Variables

### Required for Production:
- `VITE_PRIVY_APP_ID`: Get from https://console.privy.io/
- `MONAD_RPC_URL`: https://testnet1.monad.xyz
- `GAME_CONTRACT_ADDRESS`: 0xceCBFF203C8B6044F52CE23D914A1bfD997541A4

### Optional:
- `DATABASE_URL`: PostgreSQL connection string
- `NODE_ENV`: production/development
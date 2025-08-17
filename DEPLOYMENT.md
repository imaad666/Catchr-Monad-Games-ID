# Deployment Guide for Monad Games ID Integration

## Quick Deployment to Vercel

### 1. Prepare Repository
```bash
# Clone/download the project files
# Ensure all files are in your Git repository
git add .
git commit -m "Add Catchr game with Monad Games ID integration"
git push origin main
```

### 2. Deploy to Vercel
1. Go to https://vercel.com/dashboard
2. Click "New Project"
3. Import your Git repository
4. Vercel will auto-detect the settings

### 3. Configure Environment Variables
In Vercel dashboard, add these environment variables:

**Required:**
- `VITE_PRIVY_APP_ID`: Get from https://console.privy.io/
- `MONAD_RPC_URL`: `https://testnet1.monad.xyz`
- `GAME_CONTRACT_ADDRESS`: `0xceCBFF203C8B6044F52CE23D914A1bfD997541A4`

**Optional:**
- `DATABASE_URL`: PostgreSQL connection (leave empty to use in-memory storage)

### 4. Deploy and Test
1. Click "Deploy" in Vercel
2. Wait for build to complete
3. Test wallet connection functionality
4. Verify Monad testnet integration

## Registering with Monad Games ID

### 1. Access Your Deployed Game
- Visit your Vercel deployment URL
- Ensure wallet connection works

### 2. Register on Monad Testnet
1. Visit: https://testnet.monadexplorer.com/address/0xceCBFF203C8B6044F52CE23D914A1bfD997541A4?tab=Contract
2. Connect your wallet to the game
3. Complete the registration process
4. Verify game appears in Monad Games ID registry

### 3. Test Score Submission
1. Play the game and achieve a score
2. Submit score to blockchain
3. Verify score appears on Monad testnet
4. Check cross-game leaderboards

## Build Commands for Vercel

The project is configured with these build commands:
- **Build Command**: `vite build && esbuild server/index.ts --platform=node --packages=external --bundle --format=esm --outdir=dist`
- **Output Directory**: `dist/public`
- **Install Command**: `npm install`

## Troubleshooting

### Common Issues:
1. **Privy Authentication Fails**: Verify VITE_PRIVY_APP_ID is correct
2. **Blockchain Connection Issues**: Check MONAD_RPC_URL and contract address
3. **Build Failures**: Ensure all dependencies are in package.json

### Verification Steps:
1. Browser console shows no authentication errors
2. Wallet connection button works
3. Game registration API calls succeed
4. Scores submit to Monad testnet successfully

## Next Steps After Deployment

1. **Test thoroughly**: Verify all blockchain features work
2. **Register game**: Complete Monad Games ID registration
3. **Monitor**: Check game appears in cross-game leaderboards
4. **Optimize**: Improve gameplay and add features

## Support Resources

- **Monad Testnet**: https://testnet.monadexplorer.com/
- **Privy Docs**: https://docs.privy.io/
- **Vercel Docs**: https://vercel.com/docs
- **Monad Games ID**: Check documentation for latest integration guides
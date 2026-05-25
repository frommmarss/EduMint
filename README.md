# EduMint

A "Proof of Knowledge" decentralized application built for the Monad Testnet. 

Users take an English grammar assessment, and upon scoring a perfect 10/10, they can mint an immutable on-chain achievement certificate.

## Technologies Used

- **Frontend:** Next.js 15 (App Router), Tailwind CSS v4, React Query
- **Web3:** Wagmi v2, Viem, RainbowKit
- **Smart Contracts:** Solidity, Hardhat
- **Network:** Monad Testnet

## Quick Start

### 1. Smart Contract Setup

1. Navigate to the `hardhat` directory:
   ```bash
   cd hardhat
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file from the example:
   ```bash
   cp .env.example .env
   ```
4. Add your Monad Testnet private key to `.env`.
5. Compile and deploy the contract:
   ```bash
   npm run deploy
   ```
6. Copy the deployed contract address and update the `NEXT_PUBLIC_CONTRACT_ADDRESS` variable in your frontend environment.

### 2. Frontend Setup

1. Return to the root directory and install dependencies:
   ```bash
   npm install
   ```
2. Set up your WalletConnect Project ID in `app/providers.tsx` or as an environment variable (optional placeholder currently used).
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Roadmap

- Upgrade from event-based certification to ERC-721 NFT for Mainnet.
- Implement server-side verification to prevent client-side scoring manipulation.
- Expand the quiz question bank via backend integration.

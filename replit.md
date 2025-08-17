# Overview

This is a full-stack web-based gaming application called "Catchr" built with React, TypeScript, and Express. The application is a hand-gesture controlled coin-catching game that integrates with Monad Games ID for blockchain-based score tracking and leaderboards. Players use their mouse or touch input to control a hand cursor and catch coins while avoiding obstacles, with scores being submitted to the Monad blockchain network for competitive play.

# User Preferences

Preferred communication style: Simple, everyday language.
Deployment preference: Vercel deployment for Monad Games ID testnet registration
Target: Register game with Monad Games ID testnet at contract 0xceCBFF203C8B6044F52CE23D914A1bfD997541A4

# System Architecture

## Frontend Architecture
- **React + TypeScript**: Modern component-based UI with strict typing
- **Vite**: Fast development server and build tool with hot module replacement
- **Tailwind CSS + Radix UI**: Utility-first styling with accessible component primitives
- **Zustand**: Lightweight state management for game state, audio, and wallet connections
- **TanStack Query**: Server state management for API interactions
- **Canvas-based Game Engine**: Custom 2D game logic using HTML5 Canvas API

## Backend Architecture
- **Express.js**: RESTful API server with middleware for logging and error handling
- **TypeScript**: Type-safe server-side development
- **Memory Storage**: In-memory data storage for development (designed to be replaced with database)
- **Modular Route System**: Organized API endpoints for game registration and score submission

## Database & ORM
- **Drizzle ORM**: Type-safe database operations with PostgreSQL dialect
- **Schema-driven Design**: Centralized database schema definitions in shared directory
- **Migration System**: Database versioning through Drizzle Kit

## Authentication & Blockchain Integration
- **Privy**: Wallet connection and authentication provider
- **Monad Network**: Integration with Monad testnet blockchain for game identity
- **Ethers.js**: Blockchain interaction library for wallet operations
- **MonadGamesService**: Custom service layer for game registration and score submission

## Game Architecture
- **State Management Pattern**: Separate stores for game phase, score tracking, audio, and wallet state
- **Component Separation**: Clear separation between UI components, game logic, and canvas rendering
- **Audio System**: Centralized audio management with mute/unmute functionality
- **Real-time Rendering**: Animation frame-based game loop for smooth gameplay

## Build & Development
- **Monorepo Structure**: Client, server, and shared code in organized directories
- **ESBuild**: Fast bundling for production builds
- **Path Mapping**: TypeScript path aliases for clean imports
- **Asset Pipeline**: Support for game assets including GLTF models and audio files

# External Dependencies

## Blockchain Services
- **Monad Testnet**: Blockchain network for score submission and player identity
- **Privy**: Wallet connection and authentication service

## Database
- **Neon Database**: Serverless PostgreSQL database (configured via DATABASE_URL)

## Development Tools
- **Replit Integration**: Vite plugin for runtime error handling in Replit environment

## UI Libraries
- **Radix UI**: Comprehensive set of accessible React components
- **Lucide React**: Icon library for UI elements
- **React Three.js**: 3D graphics capabilities (drei, fiber, postprocessing)

## Audio & Assets
- **Web Audio API**: Browser-based audio playback
- **Font Assets**: Inter font family for consistent typography
- **Game Assets**: Support for 3D models, textures, and sound files

# Recent Changes

## August 17, 2025
- ✓ Integrated existing Catchr game with Monad Games ID
- ✓ Added Privy authentication for wallet connections  
- ✓ Connected to Monad testnet (RPC: https://testnet1.monad.xyz)
- ✓ Implemented MonadGamesService for blockchain interactions
- ✓ Set up game registration and score submission system
- ✓ Configured for Vercel deployment and testnet registration
- ✓ Target contract: 0xceCBFF203C8B6044F52CE23D914A1bfD997541A4
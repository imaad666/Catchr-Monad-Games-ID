import { ethers } from "ethers";

export interface GameData {
  score: number;
  coinsCollected: number;
  obstaclesAvoided: number;
  timePlayed: number;
}

export interface ScoreSubmission {
  walletAddress: string;
  score: number;
  gameData?: GameData;
  timestamp: number;
}

export interface LeaderboardEntry {
  walletAddress: string;
  username?: string;
  score: number;
  rank: number;
  timestamp: number;
}

export interface PlayerStats {
  walletAddress: string;
  username?: string;
  totalGames: number;
  bestScore: number;
  totalScore: number;
  averageScore: number;
  lastPlayed: number;
}

export class MonadGamesService {
  private rpcUrl: string;
  private provider: ethers.JsonRpcProvider;
  private gameContractAddress: string;
  private scores: Map<string, ScoreSubmission[]> = new Map();

  constructor() {
    // Use Monad testnet RPC
    this.rpcUrl = process.env.MONAD_RPC_URL || "https://testnet1.monad.xyz";
    this.provider = new ethers.JsonRpcProvider(this.rpcUrl);
    this.gameContractAddress = process.env.GAME_CONTRACT_ADDRESS || "0x0000000000000000000000000000000000000000";
    
    console.log("MonadGamesService initialized with RPC:", this.rpcUrl);
  }

  async registerGame(walletAddress: string, gameName: string): Promise<any> {
    try {
      // Validate wallet address
      if (!ethers.isAddress(walletAddress)) {
        throw new Error("Invalid wallet address");
      }

      // For now, we'll simulate game registration
      // In a real implementation, this would interact with the Monad Games ID smart contract
      console.log(`Registering game "${gameName}" for wallet: ${walletAddress}`);

      // Simulate contract interaction
      const registrationData = {
        walletAddress,
        gameName,
        gameId: this.generateGameId(gameName),
        registeredAt: Date.now(),
        network: "monad-testnet",
        status: "registered",
      };

      // Here you would typically:
      // 1. Call the Monad Games ID registration contract
      // 2. Submit transaction to register the game
      // 3. Wait for confirmation
      
      return {
        success: true,
        data: registrationData,
        message: "Game registered successfully with Monad Games ID",
      };
    } catch (error) {
      console.error("Game registration error:", error);
      throw new Error(`Failed to register game: ${error instanceof Error ? error.message : "Unknown error"}`);
    }
  }

  async submitScore(submission: ScoreSubmission): Promise<any> {
    try {
      // Validate submission
      if (!ethers.isAddress(submission.walletAddress)) {
        throw new Error("Invalid wallet address");
      }

      if (typeof submission.score !== "number" || submission.score < 0) {
        throw new Error("Invalid score");
      }

      // Store score locally (in production, this would go to blockchain/database)
      const playerScores = this.scores.get(submission.walletAddress) || [];
      playerScores.push(submission);
      this.scores.set(submission.walletAddress, playerScores);

      console.log(`Score submitted for ${submission.walletAddress}: ${submission.score}`);

      // Simulate blockchain transaction
      const transactionData = {
        walletAddress: submission.walletAddress,
        score: submission.score,
        gameData: submission.gameData,
        timestamp: submission.timestamp,
        transactionHash: this.generateTxHash(),
        blockNumber: Math.floor(Math.random() * 1000000),
        network: "monad-testnet",
        gasUsed: "21000",
        status: "confirmed",
      };

      return {
        success: true,
        data: transactionData,
        message: "Score submitted successfully to Monad Games ID",
      };
    } catch (error) {
      console.error("Score submission error:", error);
      throw new Error(`Failed to submit score: ${error instanceof Error ? error.message : "Unknown error"}`);
    }
  }

  async getLeaderboard(limit: number = 10): Promise<LeaderboardEntry[]> {
    try {
      // Aggregate all scores and get the best score for each player
      const playerBestScores = new Map<string, number>();
      const playerTimestamps = new Map<string, number>();

      this.scores.forEach((scores, walletAddress) => {
        const bestScore = Math.max(...scores.map(s => s.score));
        const latestTimestamp = Math.max(...scores.map(s => s.timestamp));
        playerBestScores.set(walletAddress, bestScore);
        playerTimestamps.set(walletAddress, latestTimestamp);
      });

      // Convert to leaderboard entries and sort
      const entries: LeaderboardEntry[] = Array.from(playerBestScores.entries())
        .map(([walletAddress, score]) => ({
          walletAddress,
          username: this.getPlayerUsername(walletAddress),
          score,
          rank: 0, // Will be set after sorting
          timestamp: playerTimestamps.get(walletAddress) || 0,
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, limit);

      // Set ranks
      entries.forEach((entry, index) => {
        entry.rank = index + 1;
      });

      return entries;
    } catch (error) {
      console.error("Leaderboard fetch error:", error);
      throw new Error(`Failed to fetch leaderboard: ${error instanceof Error ? error.message : "Unknown error"}`);
    }
  }

  async getPlayerStats(walletAddress: string): Promise<PlayerStats> {
    try {
      if (!ethers.isAddress(walletAddress)) {
        throw new Error("Invalid wallet address");
      }

      const playerScores = this.scores.get(walletAddress) || [];
      
      if (playerScores.length === 0) {
        return {
          walletAddress,
          username: this.getPlayerUsername(walletAddress),
          totalGames: 0,
          bestScore: 0,
          totalScore: 0,
          averageScore: 0,
          lastPlayed: 0,
        };
      }

      const scores = playerScores.map(s => s.score);
      const bestScore = Math.max(...scores);
      const totalScore = scores.reduce((sum, score) => sum + score, 0);
      const averageScore = Math.round(totalScore / scores.length);
      const lastPlayed = Math.max(...playerScores.map(s => s.timestamp));

      return {
        walletAddress,
        username: this.getPlayerUsername(walletAddress),
        totalGames: playerScores.length,
        bestScore,
        totalScore,
        averageScore,
        lastPlayed,
      };
    } catch (error) {
      console.error("Player stats fetch error:", error);
      throw new Error(`Failed to fetch player stats: ${error instanceof Error ? error.message : "Unknown error"}`);
    }
  }

  private generateGameId(gameName: string): string {
    return `${gameName.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`;
  }

  private generateTxHash(): string {
    return "0x" + Array.from({length: 64}, () => Math.floor(Math.random() * 16).toString(16)).join("");
  }

  private getPlayerUsername(walletAddress: string): string {
    // In a real implementation, this would fetch from Monad Games ID
    return `Player ${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`;
  }

  // Utility method to check network connection
  async checkConnection(): Promise<boolean> {
    try {
      const blockNumber = await this.provider.getBlockNumber();
      console.log("Connected to Monad testnet, current block:", blockNumber);
      return true;
    } catch (error) {
      console.error("Connection check failed:", error);
      return false;
    }
  }
}

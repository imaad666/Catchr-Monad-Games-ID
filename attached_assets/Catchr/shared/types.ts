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

export interface GameObject {
  x: number;
  y: number;
  width: number;
  height: number;
  speed: number;
  type: 'coin' | 'obstacle';
}

export interface HandState {
  x: number;
  y: number;
  isGrabbing: boolean;
  grabRadius: number;
}

export type GamePhase = "ready" | "playing" | "ended";

export interface MonadGamesConfig {
  appId: string;
  rpcUrl: string;
  contractAddress: string;
  chainId: number;
}

import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

interface GameData {
  score: number;
  coinsCollected: number;
  obstaclesAvoided: number;
  timePlayed: number;
}

interface GameStateStore {
  score: number;
  gameData: GameData;
  isWalletConnected: boolean;
  walletAddress: string | null;
  username: string | null;
  
  // Actions
  incrementScore: (points: number) => void;
  resetScore: () => void;
  setGameData: (data: Partial<GameData>) => void;
  setWalletConnection: (connected: boolean, address?: string, username?: string) => void;
  submitScore: () => Promise<void>;
}

export const useGameState = create<GameStateStore>()(
  subscribeWithSelector((set, get) => ({
    score: 0,
    gameData: {
      score: 0,
      coinsCollected: 0,
      obstaclesAvoided: 0,
      timePlayed: 0,
    },
    isWalletConnected: false,
    walletAddress: null,
    username: null,
    
    incrementScore: (points) => {
      set((state) => ({
        score: state.score + points,
        gameData: {
          ...state.gameData,
          score: state.score + points,
          coinsCollected: state.gameData.coinsCollected + 1,
        },
      }));
    },
    
    resetScore: () => {
      set({
        score: 0,
        gameData: {
          score: 0,
          coinsCollected: 0,
          obstaclesAvoided: 0,
          timePlayed: 0,
        },
      });
    },
    
    setGameData: (data) => {
      set((state) => ({
        gameData: { ...state.gameData, ...data },
      }));
    },
    
    setWalletConnection: (connected, address, username) => {
      set({
        isWalletConnected: connected,
        walletAddress: address || null,
        username: username || null,
      });
    },
    
    submitScore: async () => {
      const { score, isWalletConnected, walletAddress, gameData } = get();
      
      if (!isWalletConnected || !walletAddress || score === 0) {
        throw new Error("Cannot submit score: wallet not connected or score is 0");
      }
      
      try {
        const response = await fetch("/api/submit-score", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            walletAddress,
            score,
            gameData,
            timestamp: Date.now(),
          }),
        });
        
        if (!response.ok) {
          throw new Error("Failed to submit score");
        }
        
        const result = await response.json();
        console.log("Score submitted successfully:", result);
      } catch (error) {
        console.error("Score submission failed:", error);
        throw error;
      }
    },
  }))
);

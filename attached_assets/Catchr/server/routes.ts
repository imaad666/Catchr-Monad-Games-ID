import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { MonadGamesService } from "./services/monadGamesId";

export async function registerRoutes(app: Express): Promise<Server> {
  const monadGamesService = new MonadGamesService();

  // Register game with Monad Games ID
  app.post("/api/register-game", async (req, res) => {
    try {
      const { walletAddress, gameName } = req.body;
      
      if (!walletAddress || !gameName) {
        return res.status(400).json({ 
          error: "walletAddress and gameName are required" 
        });
      }

      const result = await monadGamesService.registerGame(walletAddress, gameName);
      res.json(result);
    } catch (error) {
      console.error("Game registration failed:", error);
      res.status(500).json({ 
        error: "Failed to register game",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Submit score to Monad Games ID
  app.post("/api/submit-score", async (req, res) => {
    try {
      const { walletAddress, score, gameData, timestamp } = req.body;
      
      if (!walletAddress || typeof score !== "number") {
        return res.status(400).json({ 
          error: "walletAddress and score are required" 
        });
      }

      const result = await monadGamesService.submitScore({
        walletAddress,
        score,
        gameData,
        timestamp: timestamp || Date.now(),
      });

      res.json(result);
    } catch (error) {
      console.error("Score submission failed:", error);
      res.status(500).json({ 
        error: "Failed to submit score",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Get leaderboard
  app.get("/api/leaderboard", async (req, res) => {
    try {
      const { limit = "10" } = req.query;
      const leaderboard = await monadGamesService.getLeaderboard(parseInt(limit as string));
      res.json(leaderboard);
    } catch (error) {
      console.error("Failed to fetch leaderboard:", error);
      res.status(500).json({ 
        error: "Failed to fetch leaderboard",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Get player stats
  app.get("/api/player/:walletAddress", async (req, res) => {
    try {
      const { walletAddress } = req.params;
      const stats = await monadGamesService.getPlayerStats(walletAddress);
      res.json(stats);
    } catch (error) {
      console.error("Failed to fetch player stats:", error);
      res.status(500).json({ 
        error: "Failed to fetch player stats",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ 
      status: "healthy", 
      timestamp: Date.now(),
      game: "Catchr",
      version: "1.0.0"
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}

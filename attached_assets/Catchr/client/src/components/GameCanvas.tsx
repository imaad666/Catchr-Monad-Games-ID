import { useEffect, useRef, useCallback } from "react";
import { useGame } from "../lib/stores/useGame";
import { useGameState } from "../lib/stores/useGameState";
import { useAudio } from "../lib/stores/useAudio";
import { GameLogic } from "../lib/gameLogic";

export default function GameCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameLogicRef = useRef<GameLogic | null>(null);
  const animationFrameRef = useRef<number>(0);
  
  const { phase, end } = useGame();
  const { 
    score, 
    incrementScore, 
    resetScore, 
    setGameData, 
    isWalletConnected 
  } = useGameState();
  const { playHit, playSuccess } = useAudio();

  // Initialize game logic
  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size to match the updated game window
    const setCanvasSize = () => {
      canvas.width = 700; // Increased width
      canvas.height = 500; // Increased height
    };
    
    setCanvasSize();

    // Initialize game logic
    gameLogicRef.current = new GameLogic(canvas, {
      onCoinCatch: () => {
        incrementScore(10);
        playSuccess();
      },
      onObstacleHit: () => {
        playHit();
        end();
      },
      onScoreUpdate: (newScore) => {
        setGameData({ score: newScore });
      }
    });

    return () => {
      if (gameLogicRef.current) {
        gameLogicRef.current.destroy();
      }
    };
  }, [incrementScore, playHit, playSuccess, end, setGameData]);

  // Game loop
  const gameLoop = useCallback(() => {
    if (!gameLogicRef.current || phase !== "playing") return;

    gameLogicRef.current.update();
    gameLogicRef.current.render();

    animationFrameRef.current = requestAnimationFrame(gameLoop);
  }, [phase]);

  // Start/stop game loop based on phase
  useEffect(() => {
    if (phase === "playing") {
      if (gameLogicRef.current) {
        gameLogicRef.current.start();
        resetScore();
      }
      gameLoop();
    } else {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (gameLogicRef.current) {
        gameLogicRef.current.stop();
      }
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [phase, gameLoop, resetScore]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 cursor-none w-full h-full"
      style={{ touchAction: "none" }}
      width={700}
      height={500}
    />
  );
}

import { useEffect, useState } from "react";
import { useGame } from "../lib/stores/useGame";
import { useGameState } from "../lib/stores/useGameState";
import { useAudio } from "../lib/stores/useAudio";
import GameCanvas from "./GameCanvas";
import GameUI from "./GameUI";
import WalletConnection from "./WalletConnection";
import GameOver from "./GameOver";

export default function Game() {
  const { phase, start, restart } = useGame();
  const { score, isWalletConnected } = useGameState();
  const { setBackgroundMusic, setHitSound, setSuccessSound, isMuted, toggleMute } = useAudio();
  const [showWalletPrompt, setShowWalletPrompt] = useState(false);

  // Load audio assets
  useEffect(() => {
    const loadAudio = async () => {
      try {
        const backgroundMusic = new Audio("/sounds/background.mp3");
        backgroundMusic.loop = true;
        backgroundMusic.volume = 0.3;
        setBackgroundMusic(backgroundMusic);

        const hitSound = new Audio("/sounds/hit.wav");
        hitSound.volume = 0.6;
        setHitSound(hitSound);

        const successSound = new Audio("/sounds/coin.wav");
        successSound.volume = 0.4;
        setSuccessSound(successSound);
      } catch (error) {
        console.log("Audio loading failed:", error);
      }
    };

    loadAudio();
  }, [setBackgroundMusic, setHitSound, setSuccessSound]);

  const handleStartGame = () => {
    if (!isWalletConnected) {
      setShowWalletPrompt(true);
      return;
    }
    start();
  };

  const handleWalletConnected = () => {
    setShowWalletPrompt(false);
    start();
  };

  return (
    <div className="min-h-screen bg-gray-900 font-mono">
      <div className="max-w-6xl mx-auto p-6">
        
        {/* Stats and Controls Above Game */}
        <div className="mb-6 flex items-center justify-between max-w-4xl mx-auto">
          {/* Wallet Button */}
          <div className="flex-1">
            <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded font-bold text-sm">
              {isWalletConnected ? "WALLET CONNECTED" : "CONNECT WALLET"}
            </button>
          </div>
          
          {/* Stats */}
          <div className="bg-black/80 border border-purple-500 rounded p-4">
            <h2 className="text-purple-400 text-sm font-bold mb-3 tracking-wider text-center">⚡ GAME STATS ⚡</h2>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="text-purple-300">
                <span>🎯 SCORE:</span>
                <div className="text-yellow-400 font-bold text-lg">{score}</div>
              </div>
              <div className="text-purple-300">
                <span>🔗 WALLET:</span>
                <div className={`font-bold ${isWalletConnected ? "text-purple-400" : "text-red-400"}`}>
                  {isWalletConnected ? "CONNECTED" : "OFFLINE"}
                </div>
              </div>
            </div>
          </div>
          
          {/* Mute Button */}
          <div className="flex-1 flex justify-end">
            <button
              onClick={toggleMute}
              className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded font-bold text-sm"
            >
              {isMuted ? "🔇 MUTED" : "🔊 SOUND ON"}
            </button>
          </div>
        </div>

        {/* Game Window */}
        <div className="flex justify-center mb-6">
          <div className="relative w-[700px] h-[500px] border-4 border-purple-500 rounded-lg shadow-2xl overflow-hidden bg-black/80">
            {/* Main Menu */}
            {phase === "ready" && (
              <div className="absolute inset-0 z-10 bg-black/95 flex flex-col items-center justify-center">
                <div className="text-center space-y-6">
                  <h1 className="text-5xl font-bold text-purple-400 mb-4 tracking-wider">
                    CATCHR
                  </h1>
                  <p className="text-purple-300 max-w-md mx-auto">
                    Catch Monad coins • Avoid Dogeloaf obstacles
                  </p>
                  <div className="space-y-4">
                    <button
                      onClick={handleStartGame}
                      className="px-8 py-3 bg-purple-600 hover:bg-purple-500 text-white text-lg font-bold rounded transition-colors"
                    >
                      START GAME
                    </button>
                    {!isWalletConnected && (
                      <p className="text-yellow-400 text-sm">
                        Connect wallet to track scores
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Wallet Connection Prompt */}
            {showWalletPrompt && (
              <div className="absolute inset-0 z-20 bg-black/90 flex items-center justify-center">
                <WalletConnection
                  onConnect={handleWalletConnected}
                  onSkip={() => {
                    setShowWalletPrompt(false);
                    start();
                  }}
                />
              </div>
            )}

            {/* Game Over Screen */}
            {phase === "ended" && (
              <div className="absolute inset-0 z-10">
                <GameOver onRestart={restart} />
              </div>
            )}

            {/* Game Canvas */}
            <GameCanvas />

            {/* Game UI Overlay */}
            {phase === "playing" && <GameUI />}
          </div>
        </div>

        {/* Footer Stats */}
        <div className="grid grid-cols-3 gap-4 max-w-4xl mx-auto">
          <div className="bg-black/80 border border-purple-500 rounded p-3">
            <h3 className="text-purple-400 text-xs font-bold mb-2 tracking-wider">🏆 LEADERBOARD</h3>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-purple-300">
                <span>1. Player123</span>
                <span className="text-yellow-400">847</span>
              </div>
              <div className="flex justify-between text-purple-300">
                <span>2. CoinCatcher</span>
                <span className="text-yellow-400">723</span>
              </div>
              <div className="flex justify-between text-purple-300">
                <span>3. MonadFan</span>
                <span className="text-yellow-400">689</span>
              </div>
            </div>
          </div>

          <div className="bg-black/80 border border-purple-500 rounded p-3">
            <h3 className="text-purple-400 text-xs font-bold mb-2 tracking-wider">📊 NETWORK</h3>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-purple-300">
                <span>Players Online</span>
                <span className="text-blue-400">1,247</span>
              </div>
              <div className="flex justify-between text-purple-300">
                <span>Games Today</span>
                <span className="text-purple-400">8,932</span>
              </div>
              <div className="flex justify-between text-purple-300">
                <span>ETH Found</span>
                <span className="text-orange-400">127</span>
              </div>
            </div>
          </div>

          <div className="bg-black/80 border border-purple-500 rounded p-3">
            <h3 className="text-purple-400 text-xs font-bold mb-2 tracking-wider">⚡ ACTIVITY</h3>
            <div className="space-y-1 text-xs text-purple-300">
              <div>Player123 scored 847</div>
              <div>ETH token found!</div>
              <div>New high score set</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

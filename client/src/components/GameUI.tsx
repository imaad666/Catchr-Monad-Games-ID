import { useEffect, useState } from "react";
import { useGameState } from "../lib/stores/useGameState";

export default function GameUI() {
  const { score } = useGameState();
  const [showInstructions, setShowInstructions] = useState(true);

  // Hide instructions after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowInstructions(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Score Display */}
      <div className="absolute top-4 left-4 pointer-events-auto">
        <div className="bg-black/80 text-purple-300 px-4 py-2 rounded-lg backdrop-blur-sm border border-purple-500">
          <div className="text-xs opacity-75">SCORE</div>
          <div className="text-xl font-bold font-mono text-yellow-400">{score.toLocaleString()}</div>
        </div>
      </div>

      {/* Instructions that fade after 5 seconds */}
      {showInstructions && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 pointer-events-auto">
          <div className="bg-black/90 text-purple-300 px-6 py-3 rounded-lg backdrop-blur-sm text-center border border-purple-500 animate-pulse">
            <div className="text-sm">
              Move cursor to catch <span className="text-yellow-400">Monad coins</span> • Click to grab
            </div>
            <div className="text-xs opacity-75 mt-1">
              Avoid <span className="text-red-400">Dogeloaf obstacles</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

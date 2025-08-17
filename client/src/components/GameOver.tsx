import { useState, useEffect } from "react";
import { useGameState } from "../lib/stores/useGameState";
import { Trophy, RotateCcw, Wallet } from "lucide-react";

interface GameOverProps {
  onRestart: () => void;
}

export default function GameOver({ onRestart }: GameOverProps) {
  const { score, isWalletConnected, submitScore } = useGameState();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleSubmitScore = async () => {
      if (isWalletConnected && !submitted && score > 0) {
        setIsSubmitting(true);
        try {
          await submitScore();
          setSubmitted(true);
        } catch (error) {
          console.error("Score submission failed:", error);
        } finally {
          setIsSubmitting(false);
        }
      }
    };

    handleSubmitScore();
  }, [isWalletConnected, score, submitted, submitScore]);

  return (
    <div className="bg-gray-900/95 w-full h-full flex items-center justify-center">
      <div className="bg-gray-800 rounded-xl p-8 max-w-md mx-4 text-center">
        <div className="mb-6">
          <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trophy className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Game Over!</h2>
          <p className="text-gray-300">Nice try! Keep practicing to improve your score.</p>
        </div>

        <div className="mb-6">
          <div className="text-sm text-gray-400 mb-2">Final Score</div>
          <div className="text-4xl font-bold text-white font-mono">
            {score.toLocaleString()}
          </div>
        </div>

        {/* Score Submission Status */}
        {isWalletConnected ? (
          <div className="mb-6 p-4 bg-gray-700 rounded-lg">
            {isSubmitting ? (
              <div className="flex items-center justify-center gap-2 text-yellow-400">
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-yellow-400 border-t-transparent"></div>
                Submitting score...
              </div>
            ) : submitted ? (
              <div className="text-green-400 flex items-center justify-center gap-2">
                <Wallet className="w-4 h-4" />
                Score submitted to leaderboard!
              </div>
            ) : (
              <div className="text-red-400">
                Failed to submit score. Try again.
              </div>
            )}
          </div>
        ) : (
          <div className="mb-6 p-4 bg-gray-700 rounded-lg">
            <div className="text-yellow-400 text-sm">
              Connect wallet to save scores and compete on leaderboards
            </div>
          </div>
        )}

        <button
          onClick={onRestart}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-5 h-5" />
          Play Again
        </button>
      </div>
    </div>
  );
}

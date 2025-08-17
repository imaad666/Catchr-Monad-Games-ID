import { usePrivy } from "@privy-io/react-auth";
import { useGameState } from "../lib/stores/useGameState";
import { Wallet, Zap } from "lucide-react";

interface WalletConnectionProps {
  onConnect: () => void;
  onSkip: () => void;
}

export default function WalletConnection({ onConnect, onSkip }: WalletConnectionProps) {
  const { login } = usePrivy();
  const { setWalletConnection } = useGameState();

  const handleConnect = async () => {
    try {
      await login();
      setWalletConnection(true, "connected_address"); // This will be updated by the Privy hook
      onConnect();
    } catch (error) {
      console.error("Wallet connection failed:", error);
    }
  };

  return (
    <div className="bg-gray-800 rounded-xl p-8 max-w-md mx-4 text-center">
      <div className="mb-6">
        <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <Wallet className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">
          Connect with Monad Games ID
        </h2>
        <p className="text-gray-300">
          Connect your wallet to track scores, compete on leaderboards, and earn rewards!
        </p>
      </div>

      <div className="space-y-4">
        <button
          onClick={handleConnect}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
        >
          <Zap className="w-5 h-5" />
          Connect Wallet
        </button>

        <button
          onClick={onSkip}
          className="w-full border border-gray-600 hover:border-gray-500 text-gray-300 hover:text-white py-3 px-6 rounded-lg font-semibold transition-colors"
        >
          Play Without Wallet
        </button>
      </div>

      <p className="text-xs text-gray-500 mt-4">
        Scores will only be saved and submitted when wallet is connected
      </p>
    </div>
  );
}

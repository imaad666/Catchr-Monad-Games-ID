import { create } from "zustand";
import { usePrivy } from "@privy-io/react-auth";
import { useEffect } from "react";

interface WalletState {
  isConnected: boolean;
  address: string | null;
  username: string | null;
  isRegistered: boolean;
  
  // Actions
  setWalletInfo: (address: string | null, username?: string) => void;
  setRegistrationStatus: (registered: boolean) => void;
  registerWithMonadGames: () => Promise<void>;
}

export const useWallet = create<WalletState>((set, get) => ({
  isConnected: false,
  address: null,
  username: null,
  isRegistered: false,
  
  setWalletInfo: (address, username) => {
    set({
      isConnected: !!address,
      address,
      username: username || null,
    });
  },
  
  setRegistrationStatus: (registered) => {
    set({ isRegistered: registered });
  },
  
  registerWithMonadGames: async () => {
    const { address } = get();
    if (!address) throw new Error("No wallet connected");
    
    try {
      const response = await fetch("/api/register-game", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          walletAddress: address,
          gameName: "Catchr",
        }),
      });
      
      if (!response.ok) {
        throw new Error("Failed to register with Monad Games ID");
      }
      
      const result = await response.json();
      set({ isRegistered: true });
      console.log("Registered with Monad Games ID:", result);
    } catch (error) {
      console.error("Registration failed:", error);
      throw error;
    }
  },
}));

// Hook to sync Privy state with wallet store
export function useWalletSync() {
  const { user, authenticated } = usePrivy();
  const { setWalletInfo, registerWithMonadGames, isRegistered } = useWallet();
  
  useEffect(() => {
    if (authenticated && user?.wallet?.address) {
      setWalletInfo(user.wallet.address, user.id);
      
      // Auto-register if not already registered
      if (!isRegistered) {
        registerWithMonadGames().catch(console.error);
      }
    } else {
      setWalletInfo(null);
    }
  }, [authenticated, user, setWalletInfo, registerWithMonadGames, isRegistered]);
}

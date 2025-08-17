import { PrivyClientConfig } from "@privy-io/react-auth";

export const privyConfig: PrivyClientConfig = {
  loginMethods: ["wallet"],
  appearance: {
    theme: "dark",
    accentColor: "#6366f1",
    logo: "/sprites/monad-coin.svg",
  },
  embeddedWallets: {
    createOnLogin: "users-without-wallets",
  },
  defaultChain: {
    id: 41454, // Monad testnet
    name: "Monad Testnet",
    network: "monad-testnet",
    nativeCurrency: {
      decimals: 18,
      name: "MON",
      symbol: "MON",
    },
    rpcUrls: {
      default: {
        http: ["https://testnet1.monad.xyz"],
      },
      public: {
        http: ["https://testnet1.monad.xyz"],
      },
    },
    blockExplorers: {
      default: {
        name: "Monad Explorer",
        url: "https://testnet.monadexplorer.com",
      },
    },
    testnet: true,
  },
};

import { useState, useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { PrivyProvider } from "@privy-io/react-auth";
import Game from "./components/Game";
import "@fontsource/inter";
import "./index.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
});

function App() {
  const [mounted, setMounted] = useState(false);
  const privyAppId = import.meta.env.VITE_PRIVY_APP_ID || "cm52pex3l05qcwh7ez8wgb4on";

  useEffect(() => {
    console.log("Privy App ID:", privyAppId);
    setMounted(true);
  }, [privyAppId]);

  if (!mounted) {
    return (
      <div className="w-full h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <PrivyProvider
        appId={privyAppId}
        config={{
          loginMethods: ["wallet"],
          appearance: {
            theme: "dark",
            accentColor: "#6366f1",
          },
          embeddedWallets: {
            createOnLogin: "users-without-wallets",
          },
        }}
      >
        <div className="w-full h-screen bg-gray-900 overflow-hidden">
          <Game />
        </div>
      </PrivyProvider>
    </QueryClientProvider>
  );
}

export default App;

import { useState, useEffect } from "react";
import { AuthModal } from "./auth-modal";
import { NavigationSidebar } from "./navigation-sidebar";
import { MainFeed } from "./main-feed";
import { TrendingSidebar } from "./trending-sidebar";

function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(true);

  useEffect(() => {
    // Check if user is authenticated (simulate)
    const isAuth = localStorage.getItem("isAuthenticated") === "true";
    setIsAuthenticated(isAuth);
    setShowAuthModal(!isAuth);
  }, []);

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
    setShowAuthModal(false);
    localStorage.setItem("isAuthenticated", "true");
  };

  if (!isAuthenticated) {
    return (
      <div className="w-screen h-screen flex items-center justify-center noise-texture">
        <AuthModal open={showAuthModal} onAuthSuccess={handleAuthSuccess} />
      </div>
    );
  }

  return (
    <div className="w-screen h-screen overflow-hidden bg-[#FAFAF9] noise-texture">
      <NavigationSidebar />
      
      <div className="ml-[280px] mr-[350px] flex justify-center overflow-y-auto">
        <MainFeed />
      </div>
      
      <TrendingSidebar />
    </div>
  );
}

export default Home;

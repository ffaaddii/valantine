"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [noBtnPosition, setNoBtnPosition] = useState({ top: "0%", left: "0%" });
  const [hasMoved, setHasMoved] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleNoBtnHover = () => {
    // Generate random position within the viewport
    // Ensure the button stays within the viewable area (e.g., leaving some margin)
    const randomTop = Math.floor(Math.random() * 80) + 10; // 10% to 90%
    const randomLeft = Math.floor(Math.random() * 80) + 10; // 10% to 90%

    setNoBtnPosition({ top: `${randomTop}%`, left: `${randomLeft}%` });
    setHasMoved(true);
    
    // Show alert with a slight delay to allow the button to move first visually
    setTimeout(() => {
      alert("REALLY !!! i am gonna kill you say yes");
    }, 100);
  };

  const handleYesClick = () => {
    alert("Yay! Happy Valentine's Day! ❤️");
  };

  if (!isClient) return null; // Prevent hydration mismatch

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-pink-100 relative overflow-hidden">
      <div className="z-10 text-center flex flex-col items-center">
        <h1 className="text-4xl md:text-6xl font-bold text-red-600 mb-12 drop-shadow-md">
          Would you be my Valentine?
        </h1>
        
        <div className="flex gap-8 justify-center items-center w-full h-20 relative">
          <button
            onClick={handleYesClick}
            className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white text-xl font-bold rounded-full shadow-lg transition-transform transform hover:scale-110"
          >
            Yes
          </button>
          
          <button
            onMouseEnter={handleNoBtnHover}
            style={hasMoved ? {
              position: "fixed",
              top: noBtnPosition.top,
              left: noBtnPosition.left,
              transition: "all 0.2s ease-in-out",
              zIndex: 50
            } : {}}
            className="px-8 py-4 bg-red-500 hover:bg-red-600 text-white text-xl font-bold rounded-full shadow-lg"
          >
            No
          </button>
        </div>
      </div>
    </main>
  );
}

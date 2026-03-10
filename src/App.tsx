/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { Heart } from "lucide-react";
import { useMemo, useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// Import Pages
import GiftIntroPage from "./pages/GiftIntroPage";
import IntroPage from "./pages/IntroPage";
import StoryPage from "./pages/StoryPage";
import MeaningPage from "./pages/MeaningPage";
import MomentsPage from "./pages/MomentsPage";
import FinalPage from "./pages/FinalPage";
import VideoPage from "./pages/VideoPage";

function BackgroundElements() {
  const elements = useMemo(() => {
    const hearts = Array.from({ length: 40 }).map((_, i) => ({
      id: `heart-${i}`,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 20 + 10,
      delay: `${Math.random() * 15}s`,
      duration: `${Math.random() * 15 + 15}s`,
      type: Math.random() > 0.4 ? 'heart' : 'sparkle'
    }));

    const circles = [
      { id: 'c1', top: '10%', left: '10%', size: '30vw', color: 'bg-rose-100/30', delay: '0s' },
      { id: 'c2', top: '60%', left: '70%', size: '40vw', color: 'bg-pink-100/30', delay: '-5s' },
      { id: 'c3', top: '40%', left: '30%', size: '25vw', color: 'bg-rose-50/40', delay: '-10s' },
      { id: 'c4', top: '80%', left: '20%', size: '35vw', color: 'bg-pink-50/30', delay: '-15s' },
    ];

    return { hearts, circles };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Soft Blur Circles */}
      {elements.circles.map((circle) => (
        <div
          key={circle.id}
          className={`absolute rounded-full blur-[100px] animate-drift ${circle.color}`}
          style={{
            top: circle.top,
            left: circle.left,
            width: circle.size,
            height: circle.size,
            animationDelay: circle.delay,
          }}
        />
      ))}

      {/* Floating Hearts & Sparkles */}
      {elements.hearts.map((item) => (
        <div
          key={item.id}
          className={`absolute bottom-[-50px] animate-float opacity-0 ${item.type === 'sparkle' ? 'animate-sparkle' : ''}`}
          style={{
            left: item.left,
            width: item.size,
            height: item.size,
            animationDelay: item.delay,
            animationDuration: item.duration,
          }}
        >
          {item.type === 'heart' ? (
            <Heart
              className="text-rose-300/60 fill-rose-300/40"
              size={item.size}
            />
          ) : (
            <div className="w-1 h-1 bg-white/80 rounded-full blur-[1px]" />
          )}
        </div>
      ))}
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ 
          duration: 1.0, 
          ease: [0.22, 1, 0.36, 1] 
        }}
      >
        <Routes location={location}>
          <Route path="/" element={<IntroPage />} />
          <Route path="/gift-intro" element={<GiftIntroPage />} />
          <Route path="/video" element={<VideoPage />} />
          <Route path="/story" element={<StoryPage />} />
          <Route path="/meaning" element={<MeaningPage />} />
          <Route path="/moments" element={<MomentsPage />} />
          <Route path="/final" element={<FinalPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const [showGift, setShowGift] = useState(true);

  const handleOpenGift = () => {
    setShowGift(false);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        {showGift ? (
          <motion.div
            key="gift-intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: "blur(20px)" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          >
            <GiftIntroPage onOpen={handleOpenGift} />
          </motion.div>
        ) : (
          <motion.div
            key="main-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="w-full min-h-screen font-sans selection:bg-rose-200 bg-light-romantic overflow-x-hidden"
          >
            <BackgroundElements />
            <AnimatedRoutes />
          </motion.div>
        )}
      </AnimatePresence>
    </BrowserRouter>
  );
}

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Sparkles } from "lucide-react";

interface GiftIntroProps {
  onOpen: () => void;
}

const GiftBoxIllustration = () => (
  <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="filter drop-shadow-2xl">
    {/* Box Body */}
    <rect x="40" y="80" width="120" height="100" rx="8" fill="#FB7185" />
    <rect x="40" y="80" width="120" height="100" rx="8" fill="url(#paint0_linear)" fillOpacity="0.3" />
    
    {/* Box Lid */}
    <rect x="35" y="60" width="130" height="30" rx="4" fill="#FDA4AF" />
    <rect x="35" y="60" width="130" height="30" rx="4" fill="url(#paint1_linear)" fillOpacity="0.2" />
    
    {/* Ribbon Vertical */}
    <rect x="90" y="60" width="20" height="120" fill="#E11D48" />
    
    {/* Ribbon Horizontal */}
    <rect x="35" y="110" width="130" height="20" fill="#E11D48" />
    
    {/* Bow */}
    <path d="M100 65C100 65 70 25 50 45C30 65 70 75 100 65Z" fill="#E11D48" stroke="#BE123C" strokeWidth="1" />
    <path d="M100 65C100 65 130 25 150 45C170 65 130 75 100 65Z" fill="#E11D48" stroke="#BE123C" strokeWidth="1" />
    <rect x="85" y="55" width="30" height="20" rx="4" fill="#BE123C" />

    <defs>
      <linearGradient id="paint0_linear" x1="40" y1="80" x2="160" y2="180" gradientUnits="userSpaceOnUse">
        <stop stopColor="white" />
        <stop offset="1" stopColor="white" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="paint1_linear" x1="35" y1="60" x2="165" y2="90" gradientUnits="userSpaceOnUse">
        <stop stopColor="white" />
        <stop offset="1" stopColor="white" stopOpacity="0" />
      </linearGradient>
    </defs>
  </svg>
);

const GiftIntro: React.FC<GiftIntroProps> = ({ onOpen }) => {
  const [step, setStep] = useState<"initial" | "opening" | "revealed">("initial");

  const handleOpenGift = () => {
    setStep("opening");
    // Wait for the box animation to finish before showing the reveal screen
    setTimeout(() => {
      setStep("revealed");
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#fff0f3] overflow-hidden">
      {/* Floating Hearts Background (Matching the main app) */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute bottom-[-50px] opacity-0"
            initial={{ 
              left: `${Math.random() * 100}%`,
              opacity: 0,
              y: 0
            }}
            animate={{ 
              y: "-110vh",
              opacity: [0, 0.4, 0.4, 0],
              rotate: Math.random() * 360
            }}
            transition={{ 
              duration: Math.random() * 10 + 10, 
              repeat: Infinity, 
              ease: "linear",
              delay: Math.random() * 10
            }}
          >
            <Heart 
              className="text-rose-300/60 fill-rose-300/40" 
              size={Math.random() * 20 + 10} 
            />
          </motion.div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === "initial" || step === "opening" ? (
          <motion.div
            key="gift-box-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-10 flex flex-col items-center text-center px-6"
          >
            <motion.div
              animate={step === "opening" ? { 
                scale: 1.8, 
                opacity: 0,
                rotate: 15,
                filter: "blur(15px)"
              } : { 
                scale: 1,
                y: [0, -15, 0],
                rotate: [0, -2, 2, 0]
              }}
              transition={step === "opening" ? { 
                duration: 1, 
                ease: "easeIn" 
              } : {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative mb-12"
            >
              <div className="relative">
                <GiftBoxIllustration />
                <motion.div
                  animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -top-6 -right-6"
                >
                  <Sparkles className="text-amber-400" size={40} />
                </motion.div>
                <motion.div
                  animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                  className="absolute -bottom-4 -left-8"
                >
                  <Sparkles className="text-rose-300" size={32} />
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="space-y-8"
            >
              <h2 className="text-2xl md:text-3xl font-serif italic text-rose-800">
                I have something special for you...
              </h2>
              
              <motion.button
                onClick={handleOpenGift}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-rose-500 text-white rounded-full font-medium shadow-xl shadow-rose-200 transition-all hover:bg-rose-600 flex items-center gap-3 mx-auto text-lg"
              >
                Open Your Gift 🎀
              </motion.button>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="reveal-screen"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10 flex flex-col items-center text-center px-6 max-w-2xl"
          >
            {/* Burst of hearts and confetti effect */}
            <div className="absolute inset-0 pointer-events-none">
              {Array.from({ length: 25 }).map((_, i) => (
                <motion.div
                  key={`burst-${i}`}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
                  animate={{ 
                    x: (Math.random() - 0.5) * 600,
                    y: (Math.random() - 0.5) * 600,
                    opacity: 0,
                    scale: Math.random() * 2 + 0.5,
                    rotate: Math.random() * 360
                  }}
                  transition={{ duration: 2, ease: "easeOut" }}
                  className="absolute top-1/2 left-1/2"
                >
                  {i % 3 === 0 ? (
                    <Heart className="text-rose-400 fill-rose-400" size={Math.random() * 20 + 10} />
                  ) : (
                    <div 
                      className="w-2 h-2 rounded-full" 
                      style={{ backgroundColor: ['#FDA4AF', '#F472B6', '#FB7185', '#FCD34D', '#FEE2E2'][Math.floor(Math.random() * 5)] }} 
                    />
                  )}
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="space-y-6"
            >
              <h1 className="text-5xl md:text-7xl font-script text-rose-600 mb-4 drop-shadow-sm">
                Happy Birthday Sonaa🎉
              </h1>
              
              <p className="text-xl md:text-2xl font-serif text-rose-800/80 leading-relaxed">
                I made something special for you — <br />
                <span className="italic">a place where our memories live.</span>
              </p>

              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                onClick={onOpen}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-12 px-10 py-4 bg-white border-2 border-rose-500 text-rose-600 rounded-full font-bold shadow-lg transition-all hover:bg-rose-50 flex items-center gap-3 mx-auto text-lg"
              >
                Start Our Story ❤️
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GiftIntro;

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

const GiftBoxIllustration = () => (
  <svg width="240" height="240" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="filter drop-shadow-2xl">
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

interface GiftIntroPageProps {
  onOpen?: () => void;
}

const GiftIntroPage: React.FC<GiftIntroPageProps> = ({ onOpen }) => {
  const navigate = useNavigate();
  const [isOpening, setIsOpening] = React.useState(false);
  const [isOpened, setIsOpened] = React.useState(false);

  const handleOpen = () => {
    setIsOpening(true);
    // Wait for animation to finish before showing the message
    setTimeout(() => {
      setIsOpened(true);
    }, 1000);
  };

  const handleStartStory = () => {
    sessionStorage.setItem("giftOpened", "true");
    if (onOpen) {
      onOpen();
    } else {
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#fff0f3] relative overflow-hidden">
      {/* Floating Hearts Background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute bottom-[-50px]"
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
              delay: Math.random() * 5
            }}
          >
            <Heart 
              className="text-rose-300/60 fill-rose-300/40" 
              size={Math.random() * 20 + 10} 
            />
          </motion.div>
        ))}

        {/* Heart Burst Effect when opening */}
        <AnimatePresence>
          {isOpening && !isOpened && (
            <div className="absolute inset-0 flex items-center justify-center">
              {Array.from({ length: 20 }).map((_, i) => (
                <motion.div
                  key={`burst-${i}`}
                  initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
                  animate={{ 
                    scale: [0, 1.5, 1],
                    x: (Math.random() - 0.5) * 800,
                    y: (Math.random() - 0.5) * 800,
                    opacity: 0,
                    rotate: Math.random() * 360
                  }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="absolute"
                >
                  <Heart className="text-rose-400 fill-rose-400" size={Math.random() * 30 + 10} />
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence mode="wait">
        {!isOpened ? (
          <motion.div
            key="gift-box-screen"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ 
              opacity: isOpening ? 0 : 1, 
              scale: isOpening ? 1.1 : 1,
              filter: isOpening ? "blur(10px)" : "blur(0px)"
            }}
            exit={{ opacity: 0, scale: 1.5, filter: "blur(20px)" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="relative z-10 flex flex-col items-center text-center px-6"
          >
            <motion.div
              animate={isOpening ? {
                y: -50,
                rotate: [0, -5, 5, -5, 5, 0],
                scale: 1.2
              } : { 
                y: [0, -15, 0],
                rotate: [0, -2, 2, 0]
              }}
              transition={isOpening ? {
                duration: 0.5,
                ease: "easeInOut"
              } : {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative mb-8"
            >
              <GiftBoxIllustration />
              {!isOpening && (
                <motion.div
                  animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -top-4 -right-4"
                >
                  <Sparkles className="text-amber-400" size={40} />
                </motion.div>
              )}
            </motion.div>

            <h2 className="text-2xl md:text-3xl font-serif italic text-rose-800 mb-10">
              I have something special for you...
            </h2>
            
            <motion.button
              onClick={handleOpen}
              disabled={isOpening}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-rose-500 text-white rounded-full font-medium shadow-xl shadow-rose-200 transition-all hover:bg-rose-600 flex items-center gap-3 text-lg disabled:opacity-50"
            >
              Open Your Gift 🎀
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="birthday-message-screen"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative z-10 flex flex-col items-center text-center px-6 max-w-2xl"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", damping: 12, stiffness: 100, delay: 0.5 }}
              className="mb-8"
            >
              <Heart className="text-rose-500 fill-rose-500" size={80} />
            </motion.div>

            <h1 className="text-4xl md:text-6xl font-serif italic text-rose-900 mb-6 leading-tight">
              Happy Birthday Jaan ji 🎉
            </h1>
            
            <p className="text-xl md:text-2xl text-rose-700 font-light mb-12 leading-relaxed italic">
              I made something special for you — a little world where our memories live.
            </p>

            <motion.button
              onClick={handleStartStory}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-5 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-full font-medium shadow-2xl shadow-rose-300 transition-all hover:shadow-rose-400 flex items-center gap-3 text-xl"
            >
              Start Our Story ❤️
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GiftIntroPage;

import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";

interface IntroOverlayProps {
  onComplete: () => void;
}

export default function IntroOverlay({ onComplete }: IntroOverlayProps) {
  const [step, setStep] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Sequence timing
    const timers = [
      setTimeout(() => setStep(1), 500),   // Show first text
      setTimeout(() => setStep(2), 4000),  // Show second text
      setTimeout(() => setStep(3), 8000),  // Show button
    ];

    return () => timers.forEach(clearTimeout);
  }, []);

  const handleOpen = () => {
    setIsVisible(false);
    // Give time for the exit animation before calling onComplete
    setTimeout(onComplete, 1000);
  };

  if (!isVisible && step !== 3) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#fff5f5] px-6 text-center"
        >
          {/* Subtle background glow */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-rose-100/40 rounded-full blur-[120px]" />
          </div>

          <div className="relative z-10 max-w-2xl flex flex-col items-center gap-12">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.h2
                  key="text1"
                  initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -10, filter: "blur(10px)" }}
                  transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                  className="text-2xl md:text-4xl font-serif italic text-slate-800 leading-relaxed"
                >
                  Before you start… <br />
                  I just want you to know something ❤️
                </motion.h2>
              )}

              {step === 2 && (
                <motion.h2
                  key="text2"
                  initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -10, filter: "blur(10px)" }}
                  transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                  className="text-2xl md:text-4xl font-serif italic text-slate-800 leading-relaxed"
                >
                  This is not just a website… <br />
                  it’s a small piece of my heart.
                </motion.h2>
              )}

              {step === 3 && (
                <motion.div
                  key="button-container"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="flex flex-col items-center gap-6"
                >
                  <motion.h2
                    initial={{ opacity: 0, filter: "blur(5px)" }}
                    animate={{ opacity: 1, filter: "blur(0px)" }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="text-2xl md:text-4xl font-serif italic text-slate-800 leading-relaxed mb-4"
                  >
                    Are you ready?
                  </motion.h2>
                  <button
                    onClick={handleOpen}
                    className="group relative inline-flex items-center gap-3 px-12 py-4 bg-gradient-to-r from-pink-400 to-rose-400 text-white rounded-full font-medium text-xl transition-all duration-500 hover:scale-110 shadow-[0_0_20px_rgba(244,114,182,0.3)] hover:shadow-[0_0_40px_rgba(244,114,182,0.6)] active:scale-95"
                  >
                    Open It ❤️
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

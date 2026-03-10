import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { RotateCcw, Camera, Heart } from "lucide-react";
import { useState, useEffect } from "react";
import confetti from "canvas-confetti";

/**
 * FloatingParticles Component
 * Renders soft, drifting light particles for the background.
 */
function FloatingParticles() {
  const particles = Array.from({ length: 20 });
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-rose-300/40 rounded-full blur-[1px]"
          initial={{
            x: Math.random() * 100 + "%",
            y: Math.random() * 100 + "%",
            opacity: Math.random() * 0.5 + 0.2,
          }}
          animate={{
            y: [null, Math.random() * -100 - 50 + "%"],
            opacity: [null, 0],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 10,
          }}
        />
      ))}
    </div>
  );
}

/**
 * FinalPage Component
 * The concluding page with a final message and celebration.
 */
export default function FinalPage() {
  const [isFaded, setIsFaded] = useState(false);
  const [showBirthday, setShowBirthday] = useState(false);
  const [showFinalEffects, setShowFinalEffects] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setIsFaded(true);
    }, 6000); // 6 seconds delay for the initial message

    const birthdayTimer = setTimeout(() => {
      setShowBirthday(true);
    }, 8500); // 6s + 1.5s fade + 1s pause

    const effectsTimer = setTimeout(() => {
      setShowFinalEffects(true);
    }, 11500); // 8.5s + 3s (confetti duration)

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(birthdayTimer);
      clearTimeout(effectsTimer);
    };
  }, []);

  // Trigger confetti when birthday screen appears
  useEffect(() => {
    if (showBirthday) {
      const duration = 3 * 1000;
      const end = Date.now() + duration;

      const colors = ["#FFC0CB", "#FFFFFF", "#FFD700", "#FF69B4"]; // Soft pink, white, gold, hot pink

      const frame = () => {
        confetti({
          particleCount: 1,
          startVelocity: 0,
          ticks: 200,
          origin: {
            x: Math.random(),
            y: Math.random() * 0.2 - 0.1,
          },
          colors: colors,
          gravity: 0.6,
          scalar: 0.75,
          drift: Math.random() * 2 - 1,
          shapes: ["circle", "square"],
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };

      frame();
    }
  }, [showBirthday]);

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-rose-950 text-white">
      {/* Initial Deep Romantic Background Glows */}
      <motion.div 
        animate={{ opacity: isFaded ? 0 : 0.4 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0"
      >
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-rose-700 rounded-full blur-[180px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-pink-800 rounded-full blur-[180px] animate-pulse delay-1000" />
      </motion.div>

      {/* Black Cinematic Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isFaded && !showBirthday ? 1 : 0 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        className="absolute inset-0 bg-black z-40 pointer-events-none"
      />

      {/* Birthday Surprise Background */}
      <AnimatePresence>
        {showBirthday && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute inset-0 z-10 bg-gradient-to-br from-pink-100 via-rose-50 to-amber-50"
          >
            {/* Soft Ambient Glows for Birthday Screen */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-pink-200/40 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-amber-100/30 rounded-full blur-[100px]" />
            
            {/* Floating Light Particles - Appear after confetti */}
            {showFinalEffects && <FloatingParticles />}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 text-center px-6 max-w-5xl">
        {/* Initial Message */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ 
            opacity: isFaded ? 0 : 1,
            y: isFaded ? -20 : 0 
          }}
          transition={{ 
            opacity: { duration: 1.5 },
            y: { duration: 1.5 }
          }}
        >
          <h2 className="text-6xl md:text-9xl font-serif italic tracking-tighter mb-8 text-rose-50">
            Forever & Always
          </h2>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isFaded ? 0 : 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
          >
            <p className="text-xl md:text-3xl text-rose-200/90 font-light max-w-3xl mx-auto leading-relaxed font-sans italic">
              Every moment with you is a treasure. <br />
              Thank you for being my everything. <br /><br />
              No matter where life takes us, <br />
              I promise to walk every step with you. <br /><br />
              Happy Birthday to the one <br />
              who makes my world feel like home.
            </p>
          </motion.div>
        </motion.div>

        {/* Surprise Birthday Screen */}
        <AnimatePresence>
          {showBirthday && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ 
                opacity: 1, 
                scale: [0.9, 1.05, 1],
                y: 0 
              }}
              transition={{ 
                duration: 1.5,
                scale: { duration: 1.2, times: [0, 0.6, 1] },
                ease: "easeOut"
              }}
              className="absolute inset-0 flex flex-col items-center justify-center text-slate-900"
            >
              <div className="relative">
                {/* Gentle Glowing Pulse behind text - Appear after confetti */}
                {showFinalEffects && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ 
                      scale: [1, 1.2, 1],
                      opacity: [0.2, 0.4, 0.2]
                    }}
                    transition={{ 
                      opacity: { duration: 1 },
                      scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                      opacity_pulse: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                    }}
                    className="absolute inset-0 bg-pink-400/30 blur-[60px] rounded-full -z-10"
                  />
                )}
                
                <h1 className="text-5xl md:text-8xl font-serif italic mb-6 tracking-tight">
                  Happy Birthday <span className="text-rose-500 drop-shadow-sm">Swaraj (ladduu)</span> 🎉
                </h1>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 1 }}
                className="text-xl md:text-3xl font-light text-rose-400/80 font-sans italic"
              >
                You make my world brighter every day ❤️
              </motion.p>

              {/* Final Navigation Links */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3, duration: 1 }}
                className="mt-20 flex flex-col md:flex-row items-center gap-8"
              >
                <Link
                  to="/moments"
                  className="group text-rose-400/60 hover:text-rose-500 transition-colors tracking-[0.4em] uppercase text-[10px] font-medium"
                >
                  View Moments
                </Link>
                <Link
                  to="/gift-intro"
                  className="group text-rose-400/60 hover:text-rose-500 transition-colors tracking-[0.4em] uppercase text-[10px] font-medium"
                >
                  Start Over
                </Link>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

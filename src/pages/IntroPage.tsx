import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { Link, useNavigate } from "react-router-dom";
import { Heart } from "lucide-react";
import { useMemo, useState } from "react";
import IntroOverlay from "../components/IntroOverlay";

/**
 * IntroPage Component
 * The landing page of the romantic website.
 * Features a soft background, elegant typography, and a call to action.
 */
export default function IntroPage() {
  const [showOverlay, setShowOverlay] = useState(true);
  const navigate = useNavigate();

  const hearts = useMemo(() => 
    Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      size: Math.random() * 15 + 10,
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 10,
      duration: Math.random() * 15 + 15,
    })), []);

  const handleOverlayComplete = () => {
    setShowOverlay(false);
    navigate("/video");
  };

  return (
    <>
      <AnimatePresence>
        {showOverlay && (
          <IntroOverlay onComplete={handleOverlayComplete} />
        )}
      </AnimatePresence>

      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        {/* Premium Romantic Background */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          {/* Animated Gradient Base */}
          <motion.div 
            animate={{
              background: [
                "radial-gradient(circle at 20% 20%, #fff5f5 0%, #fff0f0 50%, #ffe4e6 100%)",
                "radial-gradient(circle at 80% 80%, #fff5f5 0%, #fff0f0 50%, #ffe4e6 100%)",
                "radial-gradient(circle at 20% 80%, #fff5f5 0%, #fff0f0 50%, #ffe4e6 100%)",
                "radial-gradient(circle at 80% 20%, #fff5f5 0%, #fff0f0 50%, #ffe4e6 100%)",
                "radial-gradient(circle at 20% 20%, #fff5f5 0%, #fff0f0 50%, #ffe4e6 100%)",
              ]
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute inset-0"
          />

          {/* Soft Radial Glow behind center content */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-rose-200/20 rounded-full blur-[120px] animate-pulse" />
          </div>

          {/* Subtle Floating Heart Particles */}
          {hearts.map((heart) => (
            <motion.div
              key={heart.id}
              initial={{ y: "110vh", opacity: 0, x: 0 }}
              animate={{ 
                y: "-10vh", 
                opacity: [0, 0.4, 0.4, 0],
                x: [0, 20, -20, 0],
                rotate: [0, 45, -45, 0]
              }}
              transition={{
                duration: heart.duration,
                delay: heart.delay,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{ left: heart.left }}
              className="absolute pointer-events-none"
            >
              <Heart 
                size={heart.size} 
                className="text-rose-300 fill-rose-200/30" 
              />
            </motion.div>
          ))}

          {/* Ambient Light Shifts */}
          <motion.div 
            animate={{
              opacity: [0.3, 0.5, 0.3],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-pink-100/40 rounded-full blur-[100px]"
          />
          <motion.div 
            animate={{
              opacity: [0.2, 0.4, 0.2],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
            className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-rose-100/30 rounded-full blur-[120px]"
          />
        </motion.div>

        <AnimatePresence>
          {!showOverlay && (
            <div className="relative z-10 text-center px-6 max-w-4xl">
              <h1 className="text-5xl md:text-8xl font-serif italic tracking-tight text-slate-900 mb-8 drop-shadow-sm leading-tight">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 1.5, 
                    delay: 0.5, 
                    ease: [0.22, 1, 0.36, 1] 
                  }}
                  className="block"
                >
                  Hey{" "}
                  <motion.span
                    animate={{ 
                      scale: [0.9, 1.15, 0.9],
                      filter: [
                        "drop-shadow(0 0 0px rgba(225, 29, 72, 0))",
                        "drop-shadow(0 0 20px rgba(225, 29, 72, 0.6))",
                        "drop-shadow(0 0 0px rgba(225, 29, 72, 0))"
                      ]
                    }}
                    transition={{
                      duration: 2.5,
                      delay: 1.8,
                      ease: "easeInOut"
                    }}
                    className="font-script text-rose-600 not-italic inline-block scale-90"
                  >
                    ❤️
                  </motion.span>
                  ,
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 1.5, 
                    delay: 1.2, 
                    ease: [0.22, 1, 0.36, 1] 
                  }}
                  className="block"
                >
                  this is for you…
                </motion.div>
              </h1>
              
              <motion.p
                initial={{ opacity: 0, y: 15, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ 
                  duration: 1.8, 
                  delay: 2.5, 
                  ease: [0.22, 1, 0.36, 1] 
                }}
                className="text-xl md:text-2xl text-slate-700 font-light mb-12 leading-relaxed font-sans tracking-wide"
              >
                A collection of moments and thoughts, <br className="hidden md:block" />
                crafted with love just for you.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, delay: 4.0, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center gap-4"
              >
                <Link
                  to="/story"
                  className="group relative inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-pink-400 to-rose-400 text-white rounded-full font-medium text-lg transition-all duration-500 hover:scale-105 shadow-[0_0_20px_rgba(244,114,182,0.3)] hover:shadow-[0_0_30px_rgba(244,114,182,0.5)] active:scale-95"
                >
                  Start Our Story <span className="font-script text-xl group-hover:rotate-12 transition-transform duration-300">❤️</span>
                </Link>
                <span className="text-[10px] uppercase tracking-[0.3em] text-rose-300/60 font-medium">Chapter 1 of 5</span>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </section>
    </>
  );
}

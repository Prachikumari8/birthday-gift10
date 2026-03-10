import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { ChevronLeft, Heart } from "lucide-react";
import { useMemo, useState, useRef } from "react";
import { video } from "../data";

export default function VideoPage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isEnded, setIsEnded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const hearts = useMemo(() => 
    Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      size: Math.random() * 15 + 10,
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 10,
      duration: Math.random() * 15 + 15,
    })), []);

  const togglePlayback = () => {
    const player = videoRef.current;
    if (!player) return;

    if (player.paused || player.ended) {
      if (player.ended) {
        player.currentTime = 0;
        setCurrentTime(0);
        setIsEnded(false);
      }
      void player.play();
      setIsPlaying(true);
      return;
    }

    player.pause();
    setIsPlaying(false);
  };

  const handleSeek = (value: number) => {
    const player = videoRef.current;
    if (!player) return;
    player.currentTime = value;
    setCurrentTime(value);
    if (isEnded && value < duration) {
      setIsEnded(false);
    }
  };

  return (
    <section className="relative min-h-screen bg-slate-950 flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Cinematic Background Overlay */}
      <div className="absolute inset-0 z-0">
        {/* Deep Dark Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-950 to-black opacity-90" />
        
        {/* Soft Romantic Glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-rose-900/20 rounded-full blur-[120px] animate-pulse" />
        
        {/* Floating Hearts */}
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ y: "110vh", opacity: 0 }}
            animate={{ 
              y: "-10vh", 
              opacity: [0, 0.3, 0.3, 0],
              x: [0, 30, -30, 0]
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
              className="text-rose-500/40 fill-rose-500/20" 
            />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 w-full max-w-5xl flex flex-col items-center translate-y-12">
        {/* Header with Close/Back */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="absolute top-[-80px] left-0 right-0 flex justify-between items-center px-4"
        >
          <Link
            to="/"
            className="flex items-center gap-2 text-rose-200/60 hover:text-rose-200 transition-colors group"
          >
            <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-xs uppercase tracking-[0.3em] font-medium">Back</span>
          </Link>
          <div className="flex items-center gap-2">
            <Heart size={16} className="text-rose-500 fill-rose-500" />
            <span className="text-rose-200/80 font-serif italic">Our Moment</span>
          </div>
        </motion.div>

        {/* Video Player Container with Zoom-in Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, filter: "blur(20px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ 
            duration: 1.5, 
            delay: 0.2,
            ease: [0.22, 1, 0.36, 1] 
          }}
          className="relative w-full aspect-video bg-black rounded-[2rem] shadow-[0_0_50px_rgba(225,29,72,0.2)] overflow-hidden group border border-white/10"
          onClick={togglePlayback}
        >
          <video
            ref={videoRef}
            src={video}
            className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-500 ${isPlaying || isEnded ? "opacity-100" : "opacity-0"}`}
            onLoadedMetadata={() => {
              setDuration(videoRef.current?.duration ?? 0);
            }}
            onTimeUpdate={() => {
              setCurrentTime(videoRef.current?.currentTime ?? 0);
            }}
            onPlay={() => {
              setIsEnded(false);
              setIsPlaying(true);
            }}
            onEnded={() => {
              setIsPlaying(false);
              setIsEnded(true);
              setCurrentTime(videoRef.current?.duration ?? 0);
            }}
            onPause={() => {
              if (!videoRef.current?.ended) {
                setIsPlaying(false);
              }
            }}
            playsInline
          />

          {/* Video Placeholder Content */}
          <div className={`absolute inset-0 flex items-center justify-center ${isPlaying ? "bg-transparent" : "bg-gradient-to-br from-slate-900 to-slate-800"}`}>
            <AnimatePresence mode="wait">
              {!isPlaying && !isEnded && (
                <motion.div
                  key="start"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center p-8"
                >
                  <h2 className="text-2xl md:text-3xl font-serif italic text-rose-100 mb-2">
                    Tap Anywhere to Reveal
                  </h2>
                  <p className="text-rose-200/40 text-sm font-sans tracking-widest uppercase">
                    A memory that lasts forever
                  </p>
                </motion.div>
              )}

              {isEnded && (
                <motion.div
                  key="ended"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center p-8"
                >
                  <Heart size={48} className="text-rose-500 fill-rose-500 mx-auto mb-4 animate-bounce" />
                  <h2 className="text-2xl md:text-3xl font-serif italic text-rose-100 mb-2">
                    This Cuteness
                  </h2>
                  <p className="text-rose-200/40 text-sm font-sans tracking-widest uppercase">
                    Just a little video of the person who means a lot to me.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div
            className="absolute bottom-4 left-6 right-6 z-20"
            onClick={(e) => e.stopPropagation()}
          >
            <input
              type="range"
              min={0}
              max={duration || 0}
              step={0.01}
              value={Math.min(currentTime, duration || 0)}
              onChange={(e) => handleSeek(Number(e.target.value))}
              className="w-full h-1.5 rounded-full bg-white/20 accent-rose-400 cursor-pointer"
              aria-label="Video progress"
            />
          </div>

          {/* Cinematic Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />
        </motion.div>

        {/* Footer Controls */}
        <div className="mt-12 flex flex-col items-center gap-8 min-h-[120px]">
          <AnimatePresence mode="wait">
            {!isEnded ? (
              <motion.p
                key="quote"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-rose-200/60 font-serif italic text-lg text-center max-w-md"
              >
                "Every time I watch this, I fall in love with you all over again."
              </motion.p>
            ) : (
              <motion.div
                key="cta"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="flex flex-col items-center gap-6"
              >
                <Link
                  to="/story"
                  className="group relative inline-flex items-center gap-3 px-12 py-4 bg-gradient-to-r from-pink-400 to-rose-400 text-white rounded-full font-medium text-xl transition-all duration-500 hover:scale-110 shadow-[0_0_20px_rgba(244,114,182,0.3)] hover:shadow-[0_0_40px_rgba(244,114,182,0.6)] active:scale-95 animate-gentle-pulse"
                >
                  Start Our Story ❤️
                </Link>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-rose-200/40 text-xs tracking-[0.3em] uppercase"
                >
                  Click to continue
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

import { motion, useScroll, useTransform, AnimatePresence, useMotionValue, useSpring } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Heart, ArrowLeft, X, ChevronLeft, ChevronRight } from "lucide-react";
import { timelineData } from "../data";
import { useState, useEffect, useRef } from "react";

/**
 * StoryPage Component
 * Displays the timeline of the relationship.
 * Includes a typing animation quote and a vertical timeline.
 */
function TypingText({ text }: { text: string }) {
  const [displayedText, setDisplayedText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + text[index]);
        setIndex((prev) => prev + 1);
      }, 50);
      return () => clearTimeout(timeout);
    }
  }, [index, text]);

  return (
    <span className="inline-block">
      {displayedText}
      <span className="inline-block w-[2px] h-[1em] bg-rose-900 ml-1 align-middle animate-cursor" />
    </span>
  );
}

function Envelope({ date, title, onClick, isOpening }: { date: string; title: string; onClick: () => void; isOpening: boolean }) {
  const flapVariants = {
    closed: { rotateX: 0, y: 0 },
    hover: { rotateX: -30, y: -4 },
    open: { rotateX: -110, y: -8 }
  };

  return (
    <motion.div
      animate={isOpening ? "open" : "closed"}
      whileHover={isOpening ? "open" : "hover"}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="cursor-pointer group flex flex-col items-center"
    >
      <motion.div 
        animate={isOpening ? { 
          y: -24, 
          scale: 1.08,
          boxShadow: "0 25px 50px -12px rgba(107,42,69,0.6), 0 0 20px rgba(255,122,154,0.3)"
        } : { y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-48 h-32 bg-[#6B2A45] border border-[#8A3A5A]/30 shadow-2xl rounded-md overflow-hidden flex items-center justify-center transition-all duration-700 group-hover:border-[#8A3A5A]/50"
      >
        {/* Envelope flap - Left */}
        <motion.div 
          variants={flapVariants}
          className="absolute top-0 left-0 w-full h-1/2 bg-[#8A3A5A] border-b border-[#6B2A45]/20 transform origin-top skew-y-6 z-20"
          transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
        />
        {/* Envelope flap - Right */}
        <motion.div 
          variants={flapVariants}
          className="absolute top-0 right-0 w-full h-1/2 bg-[#8A3A5A] border-b border-[#6B2A45]/20 transform origin-top -skew-y-6 z-20"
          transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
        />
        
        {/* Letter content peeking out */}
        <motion.div 
          variants={{ 
            closed: { y: 0 }, 
            hover: { y: -15 },
            open: { y: -40, scale: 1.1 } 
          }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute top-4 w-3/4 h-1/2 bg-[#FFF2E8]/90 border border-[#8A3A5A]/20 shadow-sm z-10" 
        />
        
        <Heart className="w-10 h-10 text-[#FF7A9A] fill-[#FF7A9A] z-30 drop-shadow-[0_0_8px_rgba(255,122,154,0.6)] group-hover:scale-110 group-hover:drop-shadow-[0_0_12px_rgba(255,122,154,0.8)] transition-all duration-700" />
      </motion.div>
      <div className="mt-8 text-center">
        <span className="block text-sm text-rose-900/60 font-medium uppercase tracking-[0.4em] mb-2">{date}</span>
        <span className="block text-xl font-serif italic text-[#6B2A45] max-w-[240px] leading-tight group-hover:text-[#FF7A9A] transition-colors duration-500">{title}</span>
      </div>
    </motion.div>
  );
}

function MemoryModal({ item, onClose, onNext, onPrev }: { item: any; onClose: () => void; onNext?: () => void; onPrev?: () => void }) {
  // Preload image
  useEffect(() => {
    if (item?.imageUrl) {
      const img = new Image();
      img.src = item.imageUrl;
    }
  }, [item?.imageUrl]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, pointerEvents: "none" }}
      className="fixed inset-0 z-50 flex items-center justify-center p-6 overflow-hidden"
      onClick={onClose}
    >
      {/* Dynamic Background Layer */}
      <AnimatePresence mode="wait">
        <motion.div
          key={item.imageUrl}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
        >
          <img 
            src={item.imageUrl} 
            alt="" 
            className="w-full h-full object-cover blur-[6px] scale-105"
            referrerPolicy="no-referrer"
          />
          {/* Dark Gradient Overlay (50-65% opacity) */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/60 to-slate-950/80" />
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <div className="absolute inset-y-0 left-0 flex items-center px-4 z-20">
        <button 
          onClick={(e) => { e.stopPropagation(); onPrev?.(); }}
          className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-white/50 hover:text-white transition-all backdrop-blur-md border border-white/10 group"
        >
          <ChevronLeft className="w-8 h-8 group-hover:-translate-x-1 transition-transform" />
        </button>
      </div>
      <div className="absolute inset-y-0 right-0 flex items-center px-4 z-20">
        <button 
          onClick={(e) => { e.stopPropagation(); onNext?.(); }}
          className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-white/50 hover:text-white transition-all backdrop-blur-md border border-white/10 group"
        >
          <ChevronRight className="w-8 h-8 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={item.id} // Re-animate card when item changes
          initial={{ scale: 0.8, opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={{ scale: 1, opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ scale: 0.9, opacity: 0, y: -20, filter: "blur(10px)" }}
          transition={{ type: "spring", damping: 25, stiffness: 120 }}
          className="relative z-10 w-full max-w-2xl bg-gradient-to-br from-[#8A3A5A]/95 via-[#6B2A45]/95 to-[#4A1D30]/95 backdrop-blur-xl p-8 md:p-10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.7),inset_0_0_60px_rgba(255,122,154,0.15)] border border-white/10 overflow-y-auto max-h-[90vh] ring-1 ring-white/20 mx-4 custom-scrollbar"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Soft glow matching image colors (simulated with a warm rose glow) */}
          <div className="absolute inset-0 pointer-events-none shadow-[0_0_40px_rgba(255,122,154,0.2)]" />
          {/* Animated Shimmer Effect */}
          <motion.div 
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear", repeatDelay: 1 }}
            className="absolute inset-0 pointer-events-none bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 z-10"
          />

          {/* Inner Glow Effect */}
          <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_80px_rgba(255,122,154,0.15)]" />
          
          {/* Paper texture overlay */}
          <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]" />
          
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-[#FFF2E8]/30 hover:text-[#FF7A9A] transition-all duration-500 z-20 bg-white/5 hover:bg-white/10 backdrop-blur-xl rounded-full p-2 group/close border border-white/5 hover:border-white/10 hover:shadow-[0_0_15px_rgba(255,122,154,0.2)]"
          >
            <X className="w-5 h-5 group-hover/close:scale-110 group-hover/close:drop-shadow-[0_0_12px_rgba(255,122,154,0.9)] transition-transform" />
          </button>

          <div className="text-center space-y-5 relative z-0">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="flex items-center justify-center gap-4 text-[#FF7A9A]"
            >
              <div className="h-px w-8 bg-gradient-to-r from-transparent to-[#FF7A9A]/30" />
              <span className="text-[11px] uppercase tracking-[0.4em] font-semibold opacity-60">{item.date}</span>
              <div className="h-px w-8 bg-gradient-to-l from-transparent to-[#FF7A9A]/30" />
            </motion.div>
            
            <div className="space-y-3">
              <motion.h3 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-2xl md:text-4xl font-serif italic text-[#FFF2E8] leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]"
              >
                {item.title}
              </motion.h3>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7, duration: 1 }}
                className="relative"
              >
                <p className="text-[#FFF2E8]/80 font-serif text-base md:text-xl leading-relaxed italic px-2 max-w-xl mx-auto whitespace-pre-line">
                  "{item.description}"
                </p>
              </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="flex justify-center pt-2"
            >
               <Heart className="w-7 h-7 text-[#FF7A9A] fill-[#FF7A9A] animate-[pulse_4s_ease-in-out_infinite] drop-shadow-[0_0_20px_rgba(255,122,154,0.7)]" />
            </motion.div>
          </div>
          
          {/* Decorative ambient glows */}
          <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-[#FF7A9A]/10 rounded-full blur-[80px]" />
          <div className="absolute -top-16 -left-16 w-48 h-48 bg-[#8A3A5A]/20 rounded-full blur-[80px]" />
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

function StoryBackground() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"]
  });

  // Mouse parallax values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for romantic feeling
  const springConfig = { damping: 50, stiffness: 50 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse position to -0.5 to 0.5
      mouseX.set((e.clientX / window.innerWidth) - 0.5);
      mouseY.set((e.clientY / window.innerHeight) - 0.5);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 0.15, 0.15, 0]);

  // Mouse movement transforms (restricted to 5px)
  const mouseMoveX = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const mouseMoveY = useTransform(smoothY, [-0.5, 0.5], [-5, 5]);

  return (
    <div ref={ref} className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Ultra-slow moving gradient background */}
      <motion.div 
        animate={{
          x: ["-2%", "2%", "-2%"],
          y: ["-2%", "2%", "-2%"],
          scale: [1, 1.05, 1]
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute inset-[-10%] bg-gradient-to-tr from-[#FFF2E8] via-[#FFE4E1] to-[#FFF0F5] opacity-60 blur-[120px]"
      />

      {/* Couple Silhouette - Elegant Statue Style */}
      <motion.div 
        style={{ 
          y: y1, 
          opacity,
          x: useTransform(smoothX, [-0.5, 0.5], [-2, 2])
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full max-w-2xl flex justify-center"
      >
        <svg viewBox="0 0 400 600" className="w-full h-auto text-rose-400/20 fill-current">
          {/* Elegant embrace silhouette */}
          <path d="M200 100c-15 0-25 10-25 25s10 25 25 25 25-10 25-25-10-25-25-25zM180 160c-20 20-30 50-30 80 0 40 20 70 40 100-10 30-20 60-20 90 0 50 20 100 30 150h60c10-50 30-100 30-150 0-30-10-60-20-90 20-30 40-60 40-100 0-30-10-60-30-80-10-10-25-20-40-20s-30 10-40 20z" />
          <path d="M215 115c-12 0-20 8-20 20s8 20 20 20 20-8 20-20-8-20-20-20z" opacity="0.5" />
        </svg>
      </motion.div>

      {/* Floating Hearts Layer */}
      <motion.div style={{ y: y2, x: mouseMoveX, translateY: mouseMoveY }} className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              left: Math.random() * 100 + "%", 
              top: Math.random() * 100 + "%",
              scale: Math.random() * 0.5 + 0.5,
              opacity: Math.random() * 0.3 + 0.1
            }}
            animate={{
              top: ["-10%", "110%"],
            }}
            transition={{
              top: { duration: Math.random() * 20 + 20, repeat: Infinity, ease: "linear" },
            }}
            style={{
              x: useTransform(smoothX, [-0.5, 0.5], [-(i % 5 + 1) * 2, (i % 5 + 1) * 2]),
              y: useTransform(smoothY, [-0.5, 0.5], [-(i % 5 + 1) * 2, (i % 5 + 1) * 2]),
            }}
            className="absolute"
          >
            <Heart className="text-rose-200 fill-rose-100" size={Math.random() * 20 + 10} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default function StoryPage() {
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [openingId, setOpeningId] = useState<string | null>(null);
  const [activeItem, setActiveItem] = useState<any>(timelineData[0]);
  
  const activeIndex = timelineData.findIndex(item => item.id === activeItem?.id);

  useEffect(() => {
    // Preload all background images
    timelineData.forEach((item) => {
      if (item.imageUrl) {
        const img = new Image();
        img.src = item.imageUrl;
      }
    });
  }, []);

  const handleEnvelopeClick = (item: any) => {
    if (openingId || selectedItem) return;
    setOpeningId(item.id);
    setActiveItem(item);
    
    // Delay the modal opening to allow the envelope animation to play
    setTimeout(() => {
      setSelectedItem(item);
      setOpeningId(null);
    }, 1200);
  };

  return (
    <div className="min-h-screen relative bg-[#FFF2E8]/30 overflow-hidden">
      <StoryBackground />
      
      <div className="flex flex-col lg:flex-row h-screen overflow-hidden relative z-10">
        {/* LEFT SIDE: Scrollable Timeline (40%) */}
        <div className="w-full lg:w-[40%] h-full overflow-y-auto custom-scrollbar relative border-r border-[#6B2A45]/5">
          <div className="pt-20 pb-32 px-6 md:px-12">
            {/* Header */}
            <div className="text-center mb-20">
              <motion.h2 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-6xl font-serif italic text-slate-900 mb-6"
              >
                Our Story
              </motion.h2>
              <div className="w-24 h-1 bg-[#6B2A45]/30 mx-auto rounded-full mb-8" />
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-rose-400/80 font-script text-xl italic max-w-md mx-auto"
              >
                “In all the world, there is no heart for me like yours.”
              </motion.p>
            </div>

            {/* Timeline */}
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-px h-full bg-[#6B2A45]/10" />
              
              <div className="space-y-24">
                {timelineData.map((item, index) => {
                  const isActive = activeItem?.id === item.id;
                  const isPast = index < activeIndex;
                  
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 30, x: -10 }}
                      whileInView={{ opacity: 1, y: 0, x: 0 }}
                      viewport={{ once: false, margin: "-100px" }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      onViewportEnter={() => setActiveItem(item)}
                      className={`relative flex items-center justify-center w-full group/item`}
                    >
                      {/* Timeline Dot */}
                      <motion.div 
                        animate={{ 
                          scale: isActive ? 1.5 : 1,
                          backgroundColor: isActive ? "#FF7A9A" : "#6B2A45",
                          boxShadow: isActive ? "0 0 15px rgba(255,122,154,0.8)" : "none"
                        }}
                        className="absolute left-1/2 transform -translate-x-1/2 w-2.5 h-2.5 rounded-full z-10 transition-all duration-500" 
                      />
                      
                      <div className="w-full flex justify-center">
                        <div className={`relative transition-all duration-700 ${
                          isActive 
                            ? "scale-105 opacity-100" 
                            : isPast 
                              ? "opacity-30 grayscale scale-90" 
                              : "opacity-60 grayscale-[0.5] scale-95"
                        }`}>
                        {/* Active Glow */}
                        <motion.div
                          animate={{ 
                            opacity: activeItem?.id === item.id ? 1 : 0,
                            scale: activeItem?.id === item.id ? 1.4 : 1
                          }}
                          transition={{ duration: 0.8 }}
                          className="absolute inset-0 -z-10 bg-[#FF7A9A]/20 blur-[50px] rounded-full pointer-events-none"
                        />
                        <Envelope 
                          date={item.date} 
                          title={item.title} 
                          isOpening={openingId === item.id}
                          onClick={() => handleEnvelopeClick(item)} 
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="mt-32 flex flex-col gap-6 items-center">
              <Link
                to="/"
                className="group relative inline-flex items-center gap-3 px-10 py-4 bg-white/50 backdrop-blur-sm text-[#6B2A45] border border-[#6B2A45]/10 rounded-full font-medium transition-all duration-300 hover:bg-[#FFF2E8] shadow-sm hover:shadow-md hover:-translate-y-1 active:scale-95"
              >
                <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" /> Back
              </Link>
              <Link
                to="/meaning"
                className="group relative inline-flex items-center gap-3 px-10 py-4 bg-[#6B2A45] text-[#FFF2E8] rounded-full font-medium transition-all duration-300 hover:bg-[#8A3A5A] shadow-xl shadow-[#6B2A45]/20 hover:shadow-[#6B2A45]/40 hover:-translate-y-1 active:scale-95"
              >
                What You Mean to Me <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: Sticky Photo Frame (60%) */}
        <div className="hidden lg:flex w-[60%] h-full items-center justify-center p-12 bg-slate-900/5 relative overflow-hidden">
          {/* Ambient Background Glows */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-rose-200/20 blur-[120px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200/20 blur-[120px] rounded-full" />

          <motion.div 
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-full max-w-3xl aspect-[4/5] md:aspect-video"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem?.id || "empty"}
                initial={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <div className="w-full h-full rounded-[32px] overflow-hidden shadow-[0_40px_80px_-15px_rgba(0,0,0,0.3)] border-[12px] border-white relative group">
                  <img 
                    src={activeItem?.imageUrl || "https://picsum.photos/seed/love/1200/800"} 
                    alt={activeItem?.title}
                    className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  {/* Soft Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
                  
                  {/* Caption */}
                  <div className="absolute bottom-10 left-10 right-10">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5, duration: 0.8 }}
                    >
                      <h3 className="text-white text-3xl font-serif italic mb-2 drop-shadow-lg">{activeItem?.title}</h3>
                      <p className="text-white/80 text-lg font-medium tracking-widest uppercase text-sm">{activeItem?.date}</p>
                    </motion.div>
                  </div>
                </div>
                
                {/* Decorative Frame Glow */}
                <div className="absolute -inset-4 rounded-[40px] border border-white/20 blur-sm pointer-events-none" />
                <div className="absolute -inset-1 rounded-[34px] border border-white/40 pointer-events-none" />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Memory Modal */}
      <AnimatePresence>
        {selectedItem && (
          <MemoryModal 
            item={selectedItem} 
            onClose={() => setSelectedItem(null)} 
            onNext={() => {
              const currentIndex = timelineData.findIndex(i => i.id === selectedItem.id);
              const nextIndex = (currentIndex + 1) % timelineData.length;
              setSelectedItem(timelineData[nextIndex]);
              setActiveItem(timelineData[nextIndex]);
            }}
            onPrev={() => {
              const currentIndex = timelineData.findIndex(i => i.id === selectedItem.id);
              const prevIndex = (currentIndex - 1 + timelineData.length) % timelineData.length;
              setSelectedItem(timelineData[prevIndex]);
              setActiveItem(timelineData[prevIndex]);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

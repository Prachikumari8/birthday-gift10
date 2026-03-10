import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft, Heart as HeartIcon } from "lucide-react";
import { flipCardsData } from "../data";
import { useState } from "react";

interface LoveNoteProps {
  title: string;
  content: string;
  index: number;
  isActive: boolean;
  onToggle: () => void;
  key?: number | string;
}

/**
 * LoveNote Component
 * A romantic note that reveals a message on click.
 */
function LoveNote({ title, content, index, isActive, onToggle }: LoveNoteProps) {
  // Deterministic "random" values based on index for a natural look
  const rotation = (index % 2 === 0 ? 1 : -1) * (1.5 + (index % 3)); // -4.5 to 4.5 degrees
  
  const frontBg = [
    "bg-[#fffaf0]", // Cream
    "bg-[#fff5f5]", // Light Pink
    "bg-[#fdf2f2]", // Warm White
  ][index % 3];

  const backBg = "bg-[#6B2A45]"; // Deep Rose Wine / Burgundy tone
  const backTextColor = "text-[#FDF2F2]"; // Warm Ivory
  const backSubTextColor = "text-[#FFD1DC]"; // Soft Pink

  // Offset variations for "different positions"
  const yOffset = (index % 4) * 15; // 0, 15, 30, 45px offset

  return (
    <div 
      className="relative w-full max-w-[320px] h-[320px] group"
      style={{ perspective: "1200px" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 50, rotateZ: rotation }}
        whileInView={{ opacity: 1, y: yOffset, rotateZ: rotation }}
        animate={{ 
          rotateY: isActive ? 180 : 0,
          scale: isActive ? 1.03 : 1,
          y: isActive ? yOffset - 15 : yOffset,
          rotateZ: isActive ? 0 : rotation,
          zIndex: isActive ? 50 : 10,
        }}
        whileHover={{ 
          y: isActive ? yOffset - 20 : yOffset - 8,
          scale: isActive ? 1.05 : 1.02,
          transition: { duration: 0.3 }
        }}
        viewport={{ once: true }}
        transition={{ 
          type: "spring", 
          stiffness: 260, 
          damping: 25,
          mass: 1,
          boxShadow: { duration: 0.4 }
        }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative w-full h-full cursor-pointer"
        onClick={onToggle}
      >
        {/* Front Side */}
        <div 
          className={`absolute inset-0 backface-hidden p-10 rounded-sm border border-rose-100/30 transition-colors duration-500 shadow-xl flex flex-col items-center justify-center ${frontBg}`}
          style={{ backfaceVisibility: "hidden" }}
        >
          {/* Paper texture overlay */}
          <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')] rounded-sm" />
          
          {/* Decorative line */}
          <div className="absolute top-0 left-0 w-full h-1 bg-rose-200/20" />

          <div className="relative mb-6">
            <HeartIcon className="w-10 h-10 text-rose-200 fill-rose-50" />
            <motion.div 
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <HeartIcon className="w-4 h-4 text-rose-400 fill-rose-400" />
            </motion.div>
          </div>
          
          <h3 className="text-2xl md:text-3xl font-serif italic text-slate-800 text-center leading-tight">
            {title}
          </h3>
          
          <div className="mt-6 flex items-center gap-2 text-rose-300 font-light text-xs uppercase tracking-[0.2em]">
            <span className="w-4 h-px bg-rose-200" />
            Open Note
            <span className="w-4 h-px bg-rose-200" />
          </div>

          {/* Folded corner */}
          <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl from-white/0 via-black/5 to-black/10 rounded-bl-xl pointer-events-none" />
        </div>

        {/* Back Side */}
        <div 
          className={`absolute inset-0 backface-hidden p-6 md:p-8 rounded-sm border border-rose-900/20 shadow-2xl flex flex-col items-center justify-center ${backBg}`}
          style={{ 
            backfaceVisibility: "hidden", 
            transform: "rotateY(180deg)" 
          }}
        >
          {/* Paper texture overlay */}
          <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')] rounded-sm" />
          
          <div className="flex-1 flex items-center justify-center overflow-y-auto w-full py-4 px-2 scrollbar-hide">
            <p className={`font-serif ${content.length > 180 ? 'text-sm md:text-base' : content.length > 100 ? 'text-base md:text-lg' : 'text-lg md:text-xl'} leading-relaxed text-center italic ${backTextColor}`}>
              "{content}"
            </p>
          </div>
          
          <div className="mt-auto pt-4 flex items-center gap-3">
            <div className="w-8 h-px bg-rose-400/30" />
            <HeartIcon className={`w-4 h-4 fill-current ${backSubTextColor}`} />
            <div className="w-8 h-px bg-rose-400/30" />
          </div>

          {/* Wax Seal / Stamp */}
          <div className="absolute -bottom-3 -right-3 w-10 h-10 bg-rose-400 rounded-full flex items-center justify-center shadow-lg border-4 border-white transform rotate-12">
            <HeartIcon className="w-5 h-5 text-white fill-white" />
          </div>
        </div>
      </motion.div>

      {/* Active Glow Shadow */}
      <AnimatePresence>
        {isActive && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1.1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute inset-0 -z-10 bg-rose-400/15 blur-[40px] rounded-full pointer-events-none"
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * MeaningPage Component
 * Displays love notes describing what the partner means.
 */
export default function MeaningPage() {
  const [activeCardId, setActiveCardId] = useState<number | null>(null);

  const toggleCard = (id: number) => {
    setActiveCardId(activeCardId === id ? null : id);
  };

  return (
    <motion.section 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-24 pb-32 px-6 relative z-10 min-h-screen bg-rose-50/20"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-rose-400 font-medium tracking-[0.3em] uppercase text-xs mb-4 block"
          >
            Deep from my heart
          </motion.span>
          <h2 className="text-4xl md:text-7xl font-serif italic text-slate-900 mb-8">What You Mean to Me</h2>
          <div className="w-24 h-1 bg-rose-300 mx-auto rounded-full" />
        </div>

        {/* Floating Love Notes Layout */}
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-20 md:gap-y-32 px-4">
          {flipCardsData.map((card, index) => (
            <LoveNote 
              key={card.id} 
              title={card.title} 
              content={card.content} 
              index={index}
              isActive={activeCardId === card.id}
              onToggle={() => toggleCard(card.id)}
            />
          ))}
        </div>

        <div className="mt-32 flex flex-col md:flex-row items-center justify-center gap-8">
          <Link
            to="/story"
            className="group relative inline-flex items-center gap-3 px-12 py-5 bg-white border border-rose-200 text-rose-400 rounded-full font-medium text-lg transition-all duration-300 hover:bg-rose-50 shadow-sm hover:shadow-md hover:-translate-y-1 active:scale-95"
          >
            <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" /> Our Story
          </Link>
          
          <Link
            to="/moments"
            className="group relative inline-flex items-center gap-3 px-12 py-5 bg-pink-400 text-white rounded-full font-medium text-lg transition-all duration-300 hover:bg-pink-500 shadow-xl shadow-pink-200 hover:shadow-pink-300/80 hover:-translate-y-1 active:scale-95"
          >
            Our Beautiful Moments <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.section>
  );
}

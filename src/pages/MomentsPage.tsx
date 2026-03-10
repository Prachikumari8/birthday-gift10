import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { Maximize2, X, ArrowRight, Heart as HeartIcon } from "lucide-react";
import { galleryImages } from "../data";
import { useState, useEffect } from "react";

/**
 * MomentsPage Component
 * Displays a gallery of beautiful moments in a clear heart-shaped grid.
 * Includes a romantic lightbox for viewing images.
 */
export default function MomentsPage() {
  const [selectedImage, setSelectedImage] = useState<{ url: string; title: string } | null>(null);

  // Disable scrolling when modal is open
  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedImage]);

  // Heart-shaped grid coordinates for a 9x9 grid
  // (row, col) indices
  const heartCells = [
    // Row 0
    { r: 0, c: 1 }, { r: 0, c: 2 }, { r: 0, c: 6 }, { r: 0, c: 7 },
    // Row 1
    { r: 1, c: 0 }, { r: 1, c: 1 }, { r: 1, c: 2 }, { r: 1, c: 3 }, { r: 1, c: 5 }, { r: 1, c: 6 }, { r: 1, c: 7 }, { r: 1, c: 8 },
    // Row 2
    { r: 2, c: 0 }, { r: 2, c: 1 }, { r: 2, c: 2 }, { r: 2, c: 3 }, { r: 2, c: 4 }, { r: 2, c: 5 }, { r: 2, c: 6 }, { r: 2, c: 7 }, { r: 2, c: 8 },
    // Row 3
    { r: 3, c: 0 }, { r: 3, c: 1 }, { r: 3, c: 2 }, { r: 3, c: 3 }, { r: 3, c: 4 }, { r: 3, c: 5 }, { r: 3, c: 6 }, { r: 3, c: 7 }, { r: 3, c: 8 },
    // Row 4
    { r: 4, c: 1 }, { r: 4, c: 2 }, { r: 4, c: 3 }, { r: 4, c: 4 }, { r: 4, c: 5 }, { r: 4, c: 6 }, { r: 4, c: 7 },
    // Row 5
    { r: 5, c: 2 }, { r: 5, c: 3 }, { r: 5, c: 4 }, { r: 5, c: 5 }, { r: 5, c: 6 },
    // Row 6
    { r: 6, c: 3 }, { r: 6, c: 4 }, { r: 6, c: 5 },
    // Row 7
    { r: 7, c: 4 }
  ];

  return (
    <>
      <section className="pt-16 pb-20 md:pt-24 md:pb-28 px-6 relative z-10 min-h-screen flex flex-col justify-center overflow-hidden bg-rose-50/30">
      <div className="max-w-6xl mx-auto w-full">
        <div className="text-center mb-10 md:mb-14">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif italic text-slate-900 mb-4"
          >
            Our Beautiful Moments
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "4rem" }}
            viewport={{ once: true }}
            className="h-1 bg-rose-300 mx-auto rounded-full" 
          />
          <p className="mt-4 text-rose-400 font-light italic">A heart made of our memories...</p>
        </div>

        {/* Heart-shaped Grid Layout */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative max-w-2xl mx-auto mb-16 md:mb-20"
        >
          <div className="grid grid-cols-9 gap-1 md:gap-2 aspect-square">
            {heartCells.map((cell, index) => {
              const image = galleryImages[index % galleryImages.length];
              
              // Step 1: Define random starting corners outside viewport
              const corners = [
                { x: -1200, y: -1200 }, // Top Left
                { x: 1200, y: -1200 },  // Top Right
                { x: -1200, y: 1200 },  // Bottom Left
                { x: 1200, y: 1200 },   // Bottom Right
                { x: -1500, y: 0 },     // Far Left
                { x: 1500, y: 0 },      // Far Right
              ];
              const startPos = corners[index % corners.length];

              return (
                <motion.div
                  key={`${cell.r}-${cell.c}`}
                  custom={index}
                  variants={{
                    hidden: { 
                      opacity: 0, 
                      scale: 0.5,
                      x: startPos.x,
                      y: startPos.y,
                    },
                    visible: (i: number) => ({
                      opacity: 1, 
                      scale: [0.5, 1.1, 1], 
                      x: 0,
                      y: 0,
                      rotate: [startPos.x > 0 ? 45 : -45, 0],
                      transition: { 
                        duration: 1.8, 
                        delay: i * 0.06, 
                        times: [0, 0.8, 1],
                        ease: [0.22, 1, 0.36, 1],
                      }
                    })
                  }}
                  style={{
                    gridRow: cell.r + 1,
                    gridColumn: cell.c + 1,
                  }}
                  className="relative aspect-square cursor-pointer group"
                  onClick={() => setSelectedImage({ url: image.url, title: image.title })}
                >
                  <div className="w-full h-full overflow-hidden rounded-sm md:rounded-md shadow-sm group-hover:shadow-md group-hover:shadow-rose-300/50 transition-all duration-300 group-hover:-translate-y-1">
                    <img
                      src={image.url}
                      alt={image.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-rose-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <Maximize2 className="w-4 h-4 text-white opacity-0 group-hover:opacity-100 transition-all duration-300" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
          
          {/* Subtle background glow for the heart - fades in after formation */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1.1 }}
            viewport={{ once: true }}
            transition={{ delay: 3.5, duration: 1.5 }}
            className="absolute inset-0 -z-10 bg-rose-200/30 blur-[100px] rounded-full" 
          />
        </motion.div>

        <div className="mt-20 flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link
            to="/meaning"
            className="group relative inline-flex items-center gap-3 px-10 py-4 bg-white text-rose-500 border-2 border-rose-100 rounded-full font-medium text-lg transition-all duration-300 hover:bg-rose-50 shadow-md hover:shadow-rose-100 hover:-translate-y-1 active:scale-95"
          >
            What You Mean to Me <HeartIcon className="w-5 h-5 transition-transform group-hover:scale-110" />
          </Link>
          <Link
            to="/final"
            className="group relative inline-flex items-center gap-3 px-10 py-4 bg-pink-400 text-white rounded-full font-medium text-lg transition-all duration-300 hover:bg-pink-500 shadow-lg shadow-pink-200 hover:shadow-pink-300/80 hover:-translate-y-1 active:scale-95"
          >
            A Final Message <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>

    {/* Romantic Lightbox Modal - Moved outside section to ensure perfect centering */}
    <AnimatePresence>
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] bg-black/70 backdrop-blur-[8px] flex items-center justify-center p-4 md:p-8"
          onClick={() => setSelectedImage(null)}
        >
          {/* Modal Content Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="relative w-fit h-fit flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.url}
              alt={selectedImage.title}
              referrerPolicy="no-referrer"
              className="max-w-[90vw] max-h-[85vh] w-auto h-auto rounded-[24px] object-contain block shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/20"
            />
            
            {/* Close Button - Positioned on the top-right of the image */}
            <button
              className="absolute top-4 right-4 md:top-6 md:right-6 p-2.5 bg-white/95 backdrop-blur-md text-slate-900 hover:bg-white rounded-full shadow-2xl transition-all z-[120] group border border-slate-200"
              onClick={() => setSelectedImage(null)}
              aria-label="Close modal"
            >
              <X className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  </>
);
}

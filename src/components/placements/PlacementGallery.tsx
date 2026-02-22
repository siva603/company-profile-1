import React, { memo } from 'react';
import { motion } from 'motion/react';
import { cn } from '../../config/utils';

interface PlacementGalleryProps {
  images: string[];
  activeIndex: number;
  setActiveIndex: (index: number) => void;
  isPaused: boolean;
}

export const PlacementGallery = memo(({ images, activeIndex, setActiveIndex }: PlacementGalleryProps) => {
  // Structured asymmetric layout positions with clear gutters to prevent overlapping
  const layouts = [
    { top: '0%', left: '0%', width: '44%', height: '54%' },    // Large top-left
    { top: '0%', left: '49%', width: '51%', height: '34%' },   // Wide top-right
    { top: '59%', left: '0%', width: '34%', height: '41%' },   // Small bottom-left
    { top: '39%', left: '39%', width: '61%', height: '61%' },  // Large bottom-right
  ];

  return (
    <div className="relative w-full h-full overflow-hidden rounded-2xl bg-black/40 border border-white/5">
      {images.slice(0, 4).map((src, idx) => {
        const layout = layouts[idx];
        const isActive = activeIndex === idx;
        
        return (
          <motion.div
            key={idx}
            className={cn(
              "absolute overflow-hidden cursor-pointer transition-all duration-1000 ease-in-out rounded-lg",
              isActive ? "z-30" : "z-10 opacity-40 grayscale hover:grayscale-0 hover:opacity-100"
            )}
            initial={false}
            animate={{
              top: layout.top,
              left: layout.left,
              width: layout.width,
              height: layout.height,
              scale: isActive ? 1.05 : 1,
              zIndex: isActive ? 30 : 10,
            }}
            transition={{
              type: "spring",
              stiffness: 120,
              damping: 20,
            }}
            onMouseEnter={() => setActiveIndex(idx)}
          >
            <motion.img
              src={src}
              alt={`Placement ${idx}`}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              loading="lazy"
              animate={{
                scale: isActive ? 1.05 : 1.1,
              }}
              transition={{ duration: 2 }}
            />
            {isActive && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"
              />
            )}
          </motion.div>
        );
      })}
    </div>
  );
});

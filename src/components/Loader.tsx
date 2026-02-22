import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface LoaderProps {
  onComplete: () => void;
}

const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 5500); // Total animation duration + buffer
    return () => clearTimeout(timer);
  }, [onComplete]);

  // Animation variants
  const containerVariants = {
    exit: {
      opacity: 0,
      transition: { duration: 1, ease: [0.43, 0.13, 0.23, 0.96] }
    }
  };

  // Sequence timing (seconds)
  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center cinematic-gradient overflow-hidden"
      variants={containerVariants}
      exit="exit"
    >
      {/* Background Radial Glow */}
      <motion.div 
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.3, 0.1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-[600px] h-[600px] bg-brand-blue/10 rounded-full blur-[120px]" />
      </motion.div>

      <div className="relative w-full h-full flex items-center justify-center">
        
        {/* Main Animation Stage */}
        <motion.div 
          className="relative flex items-center justify-center w-full max-w-4xl h-full"
          initial="initial"
          animate="animate"
        >
          {/* LEFT: Robot Silhouette */}
          <motion.div
            className="absolute left-[5%] md:left-[15%] flex flex-col items-center"
            initial={{ opacity: 0, x: -100 }}
            animate={
              isMobile 
                ? { 
                    opacity: [0, 1, 1, 1],
                    x: [-100, 0, 0, 120],
                    transition: {
                      times: [0, 0.2, 0.7, 1],
                      duration: 3,
                      ease: "easeInOut"
                    }
                  } 
                : { 
                    opacity: [0, 1, 1, 1, 1],
                    x: [-100, 0, 0, 0, 250],
                    scale: [1, 1, 1.4, 1, 1],
                    transition: {
                      times: [0, 0.1, 0.3, 0.5, 0.8],
                      duration: 4.5,
                      ease: "easeInOut"
                    }
                  }
            }
          >
            {/* Robot Body */}
            <div className="w-24 md:w-32 h-48 md:h-64 bg-brand-black/80 rounded-t-full relative overflow-hidden border border-white/5">
               <div className="absolute top-8 left-1/2 -translate-x-1/2 w-12 h-1 bg-brand-blue/40 blur-sm" />
               <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent" />
            </div>
            
            {/* Black Sword */}
            <motion.div 
              className="absolute -right-4 md:-right-8 top-1/2 w-1 h-32 md:h-48 bg-brand-black origin-bottom black-glow border-x border-white/5"
              initial={{ scaleY: 0 }}
              animate={{ 
                scaleY: [0, 1, 1],
                boxShadow: ["0 0 0px rgba(0,0,0,0)", "0 0 20px rgba(0,0,0,0.8)", "0 0 10px rgba(0,0,0,0.5)"]
              }}
              transition={{ delay: isMobile ? 0.5 : 1.5, duration: 1 }}
            >
               <motion.div 
                 className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent"
                 animate={{ top: ["-100%", "100%"] }}
                 transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
               />
            </motion.div>
          </motion.div>

          {/* RIGHT: Student Silhouette */}
          <motion.div
            className="absolute right-[5%] md:right-[15%] flex flex-col items-center"
            initial={{ opacity: 0, x: 100 }}
            animate={
              isMobile 
                ? { 
                    opacity: [0, 1, 1, 1],
                    x: [100, 0, 0, -120],
                    transition: {
                      times: [0, 0.2, 0.7, 1],
                      duration: 3,
                      ease: "easeInOut"
                    }
                  } 
                : { 
                    opacity: [0, 1, 1, 1, 1],
                    x: [100, 0, 0, 0, -250],
                    scale: [1, 1, 1, 1.4, 1],
                    transition: {
                      times: [0, 0.1, 0.5, 0.7, 0.8],
                      duration: 4.5,
                      ease: "easeInOut"
                    }
                  }
            }
          >
            {/* Student Body */}
            <div className="w-20 md:w-28 h-44 md:h-60 bg-brand-charcoal/90 rounded-t-3xl relative overflow-hidden border border-white/5">
               <div className="absolute top-10 left-1/2 -translate-x-1/2 w-10 h-10 bg-brand-blue/10 rounded-full blur-md" />
               <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent" />
            </div>

            {/* Blue Sword */}
            <motion.div 
              className="absolute -left-4 md:-left-8 top-1/2 w-1.5 h-32 md:h-48 bg-brand-blue origin-bottom blue-glow"
              initial={{ scaleY: 0 }}
              animate={{ 
                scaleY: [0, 1, 1],
                opacity: [0.8, 1, 0.8]
              }}
              transition={{ 
                scaleY: { delay: isMobile ? 0.5 : 3, duration: 1 },
                opacity: { delay: 4, duration: 1.5, repeat: Infinity }
              }}
            >
              {/* Particles */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-brand-blue rounded-full"
                  initial={{ opacity: 0, x: 0, y: 0 }}
                  animate={{ 
                    opacity: [0, 1, 0],
                    x: (Math.random() - 0.5) * 30,
                    y: (Math.random() - 0.5) * 100
                  }}
                  transition={{ 
                    duration: 1 + Math.random(), 
                    repeat: Infinity, 
                    delay: (isMobile ? 1 : 4) + Math.random() 
                  }}
                />
              ))}
            </motion.div>
          </motion.div>

          {/* Clash Effects */}
          <motion.div 
            className="absolute flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: [0, 0, 1, 0],
              scale: [0.5, 0.5, 2, 6],
            }}
            transition={{ 
              times: [0, 0.8, 0.82, 0.95],
              duration: isMobile ? 3 : 4.5,
              ease: "easeOut"
            }}
          >
             {/* Blue Flash */}
             <div className="absolute w-40 h-40 bg-brand-blue rounded-full blur-3xl opacity-40" />
             {/* Shockwave */}
             <div className="shockwave w-60 h-60 opacity-30" />
          </motion.div>

          {/* Logo Reveal */}
          <motion.div
            className="absolute flex flex-col items-center justify-center text-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: [0, 0, 0, 1],
              scale: [0.8, 0.8, 0.8, 1],
            }}
            transition={{ 
              times: [0, 0.85, 0.9, 1],
              duration: 4.8,
              ease: "backOut"
            }}
          >
            <div className="relative">
              <motion.div 
                className="absolute -inset-4 bg-brand-blue/20 rounded-full blur-xl"
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white relative z-10">
                AFSMV<span className="text-brand-blue">.</span>
              </h1>
            </div>
            <motion.p 
              className="mt-4 text-brand-blue/80 tracking-[0.3em] uppercase text-xs md:text-sm font-medium"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 4.2, duration: 0.8 }}
            >
              Building Your Future
            </motion.p>
          </motion.div>

        </motion.div>
      </div>
    </motion.div>
  );
};

export default Loader;

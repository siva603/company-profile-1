import React, { useEffect } from 'react';
import { motion, useAnimate } from 'motion/react';
import { Bot, User, Sword } from 'lucide-react';

const CINEMATIC_EASE = [0.22, 1, 0.36, 1];

const Logo = () => (
  <svg width="220" height="220" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Bold Stylized 'A' */}
    <path 
      d="M40 170L100 35L160 170H135L100 95L65 170H40Z" 
      fill="white" 
    />
    {/* Blue Swoosh Arrow passing through */}
    <path 
      d="M15 185C60 140 140 140 190 165" 
      stroke="#00AEEF" 
      strokeWidth="22" 
      strokeLinecap="round"
    />
    <path 
      d="M175 145L190 165L170 185" 
      stroke="#00AEEF" 
      strokeWidth="22" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    />
  </svg>
);

export const LoadingScreen = ({ onFinished }: { onFinished: () => void }) => {
  const [scope, animate] = useAnimate();

  useEffect(() => {
    const runAnimation = async () => {
      // 1. Robot Zoom (0 - 1.2s)
      await animate("#robot", { scale: [0.6, 1.6], opacity: [0, 1] }, { duration: 1.2, ease: CINEMATIC_EASE });
      await animate("#robot", { opacity: 0, scale: 2.2 }, { duration: 0.15 });

      // 2. Student Zoom (1.35 - 2.55s)
      await animate("#student", { scale: [0.6, 1.6], opacity: [0, 1] }, { duration: 1.2, ease: CINEMATIC_EASE });
      await animate("#student", { opacity: 0, scale: 2.2 }, { duration: 0.15 });

      // 3. Swords Slide (2.7 - 3.2s)
      animate("#sword-left", { x: [-500, -60], opacity: [0, 1], rotate: [45, 45] }, { duration: 0.5, ease: CINEMATIC_EASE });
      await animate("#sword-right", { x: [500, 60], opacity: [0, 1], rotate: [-45, -45] }, { duration: 0.5, ease: CINEMATIC_EASE });

      // 4. Clash (3.2s)
      animate("#sword-left", { x: 0, scale: 1.3 }, { duration: 0.05 });
      animate("#sword-right", { x: 0, scale: 1.3 }, { duration: 0.05 });
      
      // Burst & Shockwave
      animate("#burst", { scale: [0, 12], opacity: [0, 1, 0] }, { duration: 0.8 });
      animate("#shockwave", { scale: [0, 25], opacity: [0, 0.6, 0] }, { duration: 1.2, ease: "easeOut" });

      // 5. Logo Appearance (3.3 - 4.3s)
      // Swords fade as logo emerges
      animate("#sword-left", { opacity: 0, scale: 0.5 }, { duration: 0.3 });
      animate("#sword-right", { opacity: 0, scale: 0.5 }, { duration: 0.3 });
      
      await animate("#logo-container", { scale: [0.4, 1], opacity: [0, 1], filter: ["blur(15px)", "blur(0px)"] }, { duration: 1, ease: CINEMATIC_EASE });

      // 6. Text Fade-in (4.3 - 5.3s)
      await animate("#text", { y: [30, 0], opacity: [0, 1] }, { duration: 1, ease: CINEMATIC_EASE });

      // 7. Finish (6.5s)
      setTimeout(onFinished, 1200);
    };

    runAnimation();
  }, [animate, onFinished]);

  return (
    <div
      ref={scope}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'black',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        color: 'white',
      }}
    >
      {/* Robot */}
      <div id="robot" style={{ position: 'absolute', opacity: 0 }}>
        <Bot size={180} strokeWidth={1} className="text-blue-400" />
      </div>

      {/* Student */}
      <div id="student" style={{ position: 'absolute', opacity: 0 }}>
        <User size={180} strokeWidth={1} className="text-emerald-400" />
      </div>

      {/* Swords */}
      <div id="sword-left" style={{ position: 'absolute', opacity: 0 }}>
        <Sword size={160} className="text-blue-400" />
      </div>
      <div id="sword-right" style={{ position: 'absolute', opacity: 0 }}>
        <Sword size={160} className="text-emerald-400" style={{ transform: 'scaleX(-1)' }} />
      </div>

      {/* Clash Effects */}
      <div id="burst" style={{
        position: 'absolute',
        width: '100px',
        height: '100px',
        background: 'white',
        borderRadius: '50%',
        filter: 'blur(30px)',
        zIndex: 10,
        opacity: 0
      }} />
      <div id="shockwave" style={{
        position: 'absolute',
        width: '100px',
        height: '100px',
        borderRadius: '50%',
        border: '3px solid rgba(255,255,255,0.8)',
        zIndex: 5,
        opacity: 0
      }} />

      {/* Logo & Text Container */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3rem', zIndex: 100 }}>
        <div id="logo-container" style={{ position: 'relative', opacity: 0 }}>
          <Logo />
          <motion.div
            animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.2, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
            style={{
              position: 'absolute',
              inset: -60,
              background: 'radial-gradient(circle, rgba(0, 174, 239, 0.3) 0%, transparent 70%)',
              borderRadius: '50%',
              zIndex: -1
            }}
          />
        </div>

        <h2
          id="text"
          style={{
            opacity: 0,
            fontSize: '2rem',
            fontWeight: 900,
            textTransform: 'uppercase',
            letterSpacing: '0.5em',
            textAlign: 'center',
            background: 'linear-gradient(to right, #fff, #00AEEF, #fff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundSize: '200% auto',
            maxWidth: '90vw',
            lineHeight: 1.4
          }}
        >
          ARE YOU READY TO MASTER THE FUTURE?
        </h2>
      </div>
    </div>
  );
};

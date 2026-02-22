import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote } from 'lucide-react';
import { cn } from '../../config/utils';

const testimonials = [
  { name: 'Rahul Sharma', text: 'The training at AFSMV Tech was life-changing. The mentors really care about your success and the placement support is unmatched.' },
  { name: 'Priya Patel', text: 'I transitioned from a non-tech background to Data Science thanks to AFSMV. Their project-based approach made complex concepts easy to understand.' },
  { name: 'Ankit Verma', text: 'AFSMV provided me with the technical edge I needed to crack Google. The mock interviews were incredibly helpful.' },
  { name: 'Sneha Reddy', text: 'The MERN stack course is top-notch. I built real-world projects that impressed my interviewers at Microsoft.' },
  { name: 'Vikram Singh', text: 'Excellent placement cell! They connected me with multiple top-tier companies within weeks of finishing my course.' },
  { name: 'Neha Gupta', text: 'The Python for AI/ML course is very comprehensive. I am now working as an AI Engineer at Adobe.' },
  { name: 'Arjun Kumar', text: 'AFSMV Tech is the best place for career transition. Their industry-aligned curriculum is exactly what companies look for.' },
  { name: 'Megha Das', text: 'I highly recommend AFSMV for anyone looking to start a career in tech. The support system here is fantastic.' },
  { name: 'Suresh Raina', text: 'Cracked Amazon thanks to the intensive coding bootcamps at AFSMV. The focus on DSA is exceptional.' },
  { name: 'Kavita Iyer', text: 'The soft skills training was as important as the technical one. It gave me the confidence to ace my interviews.' },
];

export const TestimonialCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    
    let interval: NodeJS.Timeout;
    if (!isPaused) {
      interval = setInterval(nextSlide, 4000);
    }
    
    return () => {
      window.removeEventListener('resize', handleResize);
      if (interval) clearInterval(interval);
    };
  }, [isPaused, nextSlide]);

  const isMobile = windowWidth < 768;
  const cardWidth = isMobile ? windowWidth * 0.85 : 400;
  const offset = isMobile ? 0 : 450;

  const getVisibleTestimonials = () => {
    const items = [];
    // We always want to render 3 items for the transition effect on desktop
    // On mobile, we still render them but they might be hidden or stacked
    for (let i = -1; i <= 1; i++) {
      const index = (activeIndex + i + testimonials.length) % testimonials.length;
      items.push({ ...testimonials[index], position: i, index });
    }
    return items;
  };

  return (
    <div 
      className="relative h-[600px] flex items-center justify-center overflow-visible perspective-[1200px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {getVisibleTestimonials().map((item) => {
          const isActive = item.position === 0;
          
          return (
            <motion.div
              key={`${item.name}-${item.index}`}
              initial={{ 
                opacity: 0, 
                scale: 0.8, 
                x: item.position * offset,
                rotateY: item.position * 45,
                zIndex: 0
              }}
              animate={{ 
                opacity: isActive ? 1 : (isMobile ? 0 : 0.5), 
                scale: isActive ? 1 : 0.9,
                x: item.position * offset,
                zIndex: isActive ? 30 : 10,
                filter: isActive ? 'blur(0px)' : 'blur(2px)',
                rotateY: isMobile ? 0 : item.position * -8,
                boxShadow: isActive ? '0 0 40px rgba(0, 174, 239, 0.2)' : 'none'
              }}
              exit={{ 
                opacity: 0, 
                scale: 0.8, 
                x: item.position * offset,
                rotateY: item.position * 45,
                zIndex: 0
              }}
              whileHover={isActive ? { scale: 1.03, boxShadow: '0 0 60px rgba(0, 174, 239, 0.3)' } : { opacity: 0.8 }}
              transition={{ 
                duration: 0.8, 
                ease: [0.4, 0, 0.2, 1] // Custom cubic-bezier
              }}
              drag={isMobile ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x > 50) prevSlide();
                else if (info.offset.x < -50) nextSlide();
              }}
              className={cn(
                "absolute rounded-[16px] p-10 flex flex-col justify-center cursor-pointer select-none transition-all duration-500",
                isActive 
                  ? "bg-gradient-to-br from-[#1A1C22] to-[#0F1115] border-brand-blue/50 shadow-[0_0_40px_rgba(0,174,239,0.2)]" 
                  : "bg-gradient-to-br from-[#121212] to-[#080808] border-white/5 opacity-50"
              )}
              style={{ 
                width: cardWidth, 
                height: 450,
                borderWidth: '1px',
                borderStyle: 'solid'
              }}
            >
              <div className="absolute top-8 left-10">
                <Quote size={40} className={cn(
                  "transition-colors duration-500",
                  isActive ? "text-brand-blue" : "text-white/10"
                )} />
              </div>
              
              <p className={cn(
                "text-lg leading-relaxed mb-10 italic transition-all duration-500 mt-8",
                isActive ? "text-white/90 font-medium" : "text-white/20"
              )}>
                "{item.text}"
              </p>
              
              <div className="pt-8 border-t border-white/10">
                <h4 className={cn(
                  "text-xl font-bold uppercase tracking-tight transition-all duration-500",
                  isActive ? "text-white" : "text-white/20"
                )}>
                  {item.name}
                </h4>
                <p className={cn(
                  "font-bold text-[10px] uppercase tracking-[0.4em] mt-2 transition-all duration-500",
                  isActive ? "text-brand-blue" : "text-white/10"
                )}>
                  ALUMNI SUCCESS
                </p>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
      
      {/* Pagination Dots */}
      <div className="absolute bottom-0 flex gap-3">
        {testimonials.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIndex(idx)}
            className={cn(
              "w-2 h-2 rounded-full transition-all duration-500",
              activeIndex === idx ? "bg-brand-blue w-8" : "bg-white/20 hover:bg-white/40"
            )}
          />
        ))}
      </div>
    </div>
  );
};

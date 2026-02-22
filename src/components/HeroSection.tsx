import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center px-6 overflow-hidden bg-[#0F1115]">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Blue Gradient Waves */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_rgba(0,174,239,0.15)_0%,_transparent_50%)]"
        />
        <motion.div
          animate={{
            y: [0, 20, 0],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_bottom_left,_rgba(0,174,239,0.15)_0%,_transparent_50%)]"
        />

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%",
              opacity: Math.random() * 0.5
            }}
            animate={{
              y: [null, "-=100"],
              opacity: [null, 0]
            }}
            transition={{
              duration: 5 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 5
            }}
            className="absolute w-1 h-1 bg-[#00AEEF] rounded-full blur-[1px]"
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="flex flex-col items-center text-center space-y-12">
          {/* Logo with Glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="absolute inset-0 bg-[#00AEEF] blur-[60px] opacity-20 rounded-full" />
            <img 
              src="/logo.png" 
              alt="AFSMV Logo" 
              className="w-48 md:w-64 relative z-10"
              onError={(e) => {
                e.currentTarget.src = "https://via.placeholder.com/200x80?text=AFSMV+TECH";
              }}
            />
          </motion.div>

          {/* Text Content */}
          <div className="space-y-6 max-w-4xl">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hero-title text-white"
            >
              EMPOWERING FUTURE <br />
              <span className="relative inline-block">
                TECH LEADERS
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1, delay: 1 }}
                  className="absolute -bottom-2 left-0 h-1 md:h-2 bg-[#00AEEF] shadow-[0_0_15px_rgba(0,174,239,0.5)]"
                />
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-2xl text-white/60 font-light tracking-wide"
            >
              Industry-ready training aligned with placements.
            </motion.p>
          </div>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-6 pt-8"
          >
            <Link 
              to="/courses" 
              className="btn-primary flex items-center gap-3 group px-10 py-4 text-lg"
            >
              Explore Courses 
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/about" 
              className="btn-outline-blue px-10 py-4 text-lg"
            >
              Learn More
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

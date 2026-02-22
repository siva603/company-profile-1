import React from 'react';
import { motion } from 'motion/react';
import { Shield, Cpu, Code, Users } from 'lucide-react';

const MainContent: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5, ease: "easeOut" }}
      className="min-h-screen w-full bg-brand-black text-white selection:bg-brand-blue/30"
    >
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-8 py-6 flex justify-between items-center border-b border-white/5 backdrop-blur-md">
        <div className="text-2xl font-bold tracking-tighter">
          AFSMV<span className="text-brand-blue">.</span>
        </div>
        <div className="hidden md:flex space-x-8 text-sm font-medium uppercase tracking-widest text-white/60">
          <a href="#" className="hover:text-brand-blue transition-colors">Services</a>
          <a href="#" className="hover:text-brand-blue transition-colors">Academy</a>
          <a href="#" className="hover:text-brand-blue transition-colors">Career</a>
          <a href="#" className="hover:text-brand-blue transition-colors">Contact</a>
        </div>
        <button 
          onClick={() => {
            localStorage.removeItem('afsmv_loader_shown');
            window.location.reload();
          }}
          className="px-6 py-2 bg-brand-blue text-brand-black font-bold text-xs uppercase tracking-widest rounded-full hover:scale-105 transition-transform"
        >
          Replay Intro
        </button>
      </nav>

      {/* Hero Section */}
      <main className="pt-32 px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            <h2 className="text-brand-blue text-sm font-bold uppercase tracking-[0.4em] mb-4">
              Next-Gen Tech Solutions
            </h2>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-none mb-8">
              Empowering <br /> 
              <span className="text-white/40">Digital</span> Pioneers.
            </h1>
            <p className="text-lg text-white/60 max-w-md mb-10 leading-relaxed">
              AFSMV Tech Services provides premium engineering solutions and world-class developer training to bridge the gap between education and industry.
            </p>
            <div className="flex space-x-4">
              <button className="px-8 py-4 bg-white text-brand-black font-bold rounded-xl hover:bg-brand-blue hover:text-brand-black transition-colors">
                Explore Services
              </button>
              <button className="px-8 py-4 border border-white/10 font-bold rounded-xl hover:bg-white/5 transition-colors">
                Our Story
              </button>
            </div>
          </motion.div>

          <motion.div 
            className="relative aspect-square"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.8, duration: 1.2 }}
          >
            <div className="absolute inset-0 bg-brand-blue/10 rounded-full blur-[100px] animate-pulse" />
            <div className="relative h-full w-full border border-white/5 rounded-3xl overflow-hidden bg-brand-charcoal/40 backdrop-blur-sm flex items-center justify-center">
               <Cpu size={120} className="text-brand-blue/20" />
               <div className="absolute bottom-8 left-8 right-8 grid grid-cols-2 gap-4">
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                    <Code size={20} className="text-brand-blue mb-2" />
                    <div className="text-xs font-bold uppercase tracking-widest">Development</div>
                  </div>
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                    <Shield size={20} className="text-brand-blue mb-2" />
                    <div className="text-xs font-bold uppercase tracking-widest">Security</div>
                  </div>
               </div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="mt-32 grid grid-cols-2 md:grid-cols-4 gap-8 pb-20">
          {[
            { label: 'Clients', value: '250+' },
            { label: 'Projects', value: '1.2k' },
            { label: 'Students', value: '5k+' },
            { label: 'Success Rate', value: '98%' },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.2 + (i * 0.1) }}
              className="text-center"
            >
              <div className="text-4xl font-bold mb-1">{stat.value}</div>
              <div className="text-xs uppercase tracking-widest text-white/40">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </main>
    </motion.div>
  );
};

export default MainContent;

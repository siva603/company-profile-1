import React from 'react';
import { motion } from 'motion/react';
import { SectionTitle } from '../components/SectionTitle';
import { CheckCircle2, Quote, Building2, TrendingUp, Briefcase } from 'lucide-react';
import { PlacementSectionNew } from '../components/placements/PlacementSectionNew';
import { TestimonialCarousel } from '../components/placements/TestimonialCarousel';

export const Placements = () => {
  return (
    <div className="pb-32 space-y-32">
      {/* Header */}
      <section className="bg-white/5 py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-brand-blue font-bold uppercase tracking-[0.3em] text-sm"
          >
            Career Excellence
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none"
          >
            Your Career, Our <span className="text-brand-blue">Commitment</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/40 leading-relaxed max-w-3xl mx-auto font-medium"
          >
            Our dedicated placement cell works tirelessly to connect our students with top-tier tech companies.
          </motion.p>
        </div>
      </section>

      {/* Placement Drives Showcase */}
      <section>
        <SectionTitle
          subtitle="Recent Drives"
          title="Placement Showcase"
          centered
        />
        <PlacementSectionNew />
      </section>

      {/* Placement Process */}
      <section className="max-w-7xl mx-auto px-6">
        <SectionTitle
          subtitle="How it works"
          title="Our Placement Process"
          centered
        />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { step: '01', title: 'Skill Training', desc: 'Intensive technical training aligned with industry standards.' },
            { step: '02', title: 'Soft Skills', desc: 'Communication, resume building, and mock interview sessions.' },
            { step: '03', title: 'Company Connect', desc: 'Direct access to our network of 500+ hiring partners.' },
            { step: '04', title: 'Job Offer', desc: 'Support through the final interview and salary negotiation.' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-10 relative overflow-hidden group hover-glow hover-scale-up cursor-default"
            >
              <span className="absolute -top-4 -right-4 text-8xl font-black text-white/5 group-hover:text-brand-blue/20 transition-all duration-500">{item.step}</span>
              <h3 className="text-2xl font-bold uppercase mb-4 relative z-10 group-hover:text-brand-blue transition-colors duration-500">{item.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed relative z-10 group-hover:text-white/80 transition-colors duration-500">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Company Logos */}
      <section className="max-w-7xl mx-auto px-6">
        <SectionTitle
          subtitle="Hiring Partners"
          title="Where Our Students Work"
          centered
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {[
            'Google', 'Microsoft', 'Amazon', 'Meta', 'Apple', 'Netflix',
            'Oracle', 'Adobe', 'Uber', 'Salesforce', 'Intel', 'NVIDIA'
          ].map((company, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ 
                y: -10, 
                borderColor: 'rgba(0, 174, 239, 0.5)',
                boxShadow: '0 0 30px rgba(0, 174, 239, 0.1)'
              }}
              className="glass-card h-40 flex flex-col items-center justify-center p-8 cursor-pointer transition-all duration-500 group border-white/5"
            >
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-brand-blue/20 transition-all duration-500 group-hover:rotate-6">
                <Building2 size={32} className="text-white/20 group-hover:text-brand-blue transition-colors" />
              </div>
              <span className="text-xs font-black uppercase tracking-[0.2em] text-white/30 group-hover:text-white transition-colors">
                {company}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Success Stories */}
      <section className="pb-40 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-12 md:mb-20">
          <SectionTitle
            subtitle="Testimonials"
            title="Student Success Stories"
            centered
          />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 md:px-6">
          <TestimonialCarousel />
        </div>
      </section>
    </div>
  );
};

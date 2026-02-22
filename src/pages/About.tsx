import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { SectionTitle } from '../components/SectionTitle';
import { dataService } from '../services/dataService';
import { TeamMember } from '../models/types';
import { Target, Eye, Heart, Zap } from 'lucide-react';
import { cn } from '../config/utils';

export const About = () => {
  const [team, setTeam] = useState<TeamMember[]>([]);

  useEffect(() => {
    dataService.getTeam().then(setTeam);
  }, []);

  return (
    <div className="pb-32 space-y-32">
      {/* Page Header */}
      <section className="bg-white/5 py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-primary font-bold uppercase tracking-[0.3em] text-sm"
          >
            About AFSMV Tech
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl font-bold uppercase"
          >
            Our Mission is Your <span className="text-primary">Success</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/60 leading-relaxed"
          >
            We are more than just a training institute. We are a community of innovators, educators, and industry leaders dedicated to shaping the future of tech.
          </motion.p>
        </div>
      </section>

      {/* Mission Vision Values */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { icon: Target, title: 'Our Mission', desc: 'To provide accessible, high-quality technical education that leads directly to meaningful employment.' },
          { icon: Eye, title: 'Our Vision', desc: 'To be the global leader in industry-aligned education, bridging the gap between talent and opportunity.' },
          { icon: Heart, title: 'Our Values', desc: 'Integrity, excellence, and a student-first approach in everything we do.' },
          { icon: Zap, title: 'Our Approach', desc: 'Hands-on, project-based learning combined with intensive mentorship and career coaching.' },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-10 space-y-6 group hover-glow hover-scale-up cursor-default"
          >
            <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary transition-colors duration-500">
              <item.icon size={32} className="text-primary group-hover:text-white transition-colors duration-500" />
            </div>
            <h3 className="text-2xl font-bold uppercase group-hover:text-primary transition-colors duration-500">{item.title}</h3>
            <p className="text-white/50 leading-relaxed text-sm group-hover:text-white/80 transition-colors duration-500">{item.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Leadership Team */}
      <section className="max-w-7xl mx-auto px-6">
        <SectionTitle
          subtitle="The Visionaries"
          title="Our Leadership Team"
          centered
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 transition-all duration-500"
            >
              {/* Image */}
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              
              {/* Default Overlay (Name & Position) */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8 transition-opacity duration-500 group-hover:opacity-0">
                <h3 className="text-2xl font-bold uppercase tracking-tighter">{member.name}</h3>
                <p className="text-primary font-bold text-xs uppercase tracking-widest">{member.position}</p>
              </div>

              {/* Hover Overlay (Details) */}
              <div className="absolute inset-0 bg-primary/95 p-8 flex flex-col justify-center items-center text-center translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
                <h3 className="text-2xl font-black uppercase tracking-tighter mb-2 text-black">{member.name}</h3>
                <p className="text-black/70 font-bold text-xs uppercase tracking-widest mb-6">{member.position}</p>
                <div className="w-12 h-1 bg-black mb-6" />
                <p className="text-black font-medium leading-relaxed mb-8 text-sm">
                  {member.bio}
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {member.expertise.map((exp, j) => (
                    <span key={j} className="text-[10px] border border-black/20 px-3 py-1 rounded-full uppercase font-bold text-black/60">
                      {exp}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

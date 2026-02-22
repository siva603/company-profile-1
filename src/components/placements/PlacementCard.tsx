import React, { memo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Users, Calendar, Building2, CheckCircle2, ArrowRight } from 'lucide-react';
import { PlacementRecord } from './types';
import { cn } from '../../config/utils';

interface PlacementCardProps {
  record: PlacementRecord;
  index: number;
}

const FloatingImage = memo(({ src, className, delay = 0, isHovered }: { src: string; className: string; delay?: number; isHovered: boolean }) => (
  <motion.div
    className={cn("absolute overflow-hidden rounded-xl shadow-2xl will-change-transform", className)}
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay: delay * 0.1 }}
  >
    <motion.img
      src={src}
      alt="Placement Drive"
      className="w-full h-full object-cover"
      referrerPolicy="no-referrer"
      loading="lazy"
      animate={isHovered ? { y: 0, scale: 1 } : {
        y: [0, -15, 0],
        scale: [1, 1.05, 1],
      }}
      transition={{
        duration: 5 + delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  </motion.div>
));

export const PlacementCard = memo(({ record, index }: PlacementCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group flex flex-col lg:flex-row items-center gap-12 lg:gap-20"
      aria-label={`Placement drive at ${record.college}`}
    >
      {/* Left Side: Asymmetric Image Grid (Inspired by Video) */}
      <div className="flex-1 w-full grid grid-cols-2 gap-4 h-[400px] md:h-[500px]">
        <div className="col-span-1 row-span-2 relative overflow-hidden rounded-2xl">
          <motion.img
            src={record.images[0]}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
            animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
          />
        </div>
        <div className="col-span-1 row-span-1 relative overflow-hidden rounded-2xl">
          <motion.img
            src={record.images[1]}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
            animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
          />
        </div>
        <div className="col-span-1 row-span-1 relative overflow-hidden rounded-2xl">
          <motion.img
            src={record.images[2]}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
            animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
          />
        </div>
      </div>

      {/* Right Side: Content Panel */}
      <div className="flex-1 space-y-8">
        <div className="space-y-6">
          <div className="inline-block bg-primary/10 border border-primary/20 px-4 py-1 rounded-full">
            <span className="text-primary font-bold uppercase tracking-[0.2em] text-[10px]">
              Placement Drive
            </span>
          </div>
          
          <h3 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85] group-hover:text-primary transition-colors duration-500">
            {record.college}
          </h3>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-white/40 font-bold uppercase text-[11px] tracking-[0.2em]">
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-primary" />
              {record.date}
            </div>
            <div className="flex items-center gap-2">
              <Users size={16} className="text-primary" />
              {record.studentsPlaced}+ Students Placed
            </div>
          </div>
        </div>

        <p className="text-xl text-white/50 leading-relaxed font-medium max-w-xl border-l-2 border-primary/30 pl-6">
          An intensive recruitment drive that connected our top talent with industry leaders. Students demonstrated exceptional technical prowess and soft skills.
        </p>

        <div className="flex flex-wrap gap-2">
          {record.companies.map((company, i) => (
            <span key={i} className="text-[10px] bg-white/5 border border-white/10 px-4 py-2 rounded-full uppercase font-bold tracking-widest text-white/30 hover:text-primary hover:border-primary transition-all duration-300">
              {company}
            </span>
          ))}
        </div>

        <div className="pt-6">
          <Link 
            to="/contact" 
            className="inline-flex items-center gap-4 text-primary font-black uppercase text-sm tracking-[0.3em] group/link relative"
          >
            <span>View Drive Report</span>
            <ArrowRight size={20} className="transition-transform group-hover/link:translate-x-3 duration-500" />
            <div className="absolute -bottom-2 left-0 w-0 h-0.5 bg-primary group-hover/link:w-full transition-all duration-500" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
});

import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { cn } from '../../config/utils';
import { ArrowRight, Users } from 'lucide-react';

interface PlacementHighlightPanelProps {
  college: string;
  driveTitle: string;
  date: string;
  studentsPlaced: string;
  students: string[];
  companies: string[];
  highlights: string[];
  activeIndex: number;
}

export const PlacementHighlightPanel = memo(({
  college,
  driveTitle,
  date,
  studentsPlaced,
  companies,
}: Omit<PlacementHighlightPanelProps, 'highlights' | 'activeIndex' | 'students'>) => {
  return (
    <div className="space-y-6 flex flex-col justify-center h-full">
      <div className="space-y-4">
        <div className="inline-block border border-white/20 px-4 py-1 rounded-full">
          <span className="text-white/60 font-bold uppercase tracking-[0.2em] text-[10px]">
            Placement Drive
          </span>
        </div>
        
        <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-tight text-white">
          {college}
        </h3>
        
        <p className="text-white/50 text-base leading-relaxed max-w-md">
          Successful recruitment drive at {college} for the {driveTitle}. 
          Our students demonstrated exceptional skills securing roles in top-tier companies.
        </p>

        <div className="flex items-center gap-4 text-brand-blue font-bold uppercase text-xs tracking-widest">
          <div className="flex items-center gap-2">
            <Users size={14} />
            {studentsPlaced}+ Placed
          </div>
          <div className="w-1 h-1 bg-white/20 rounded-full" />
          <span>{date}</span>
        </div>
      </div>

      <div className="pt-6 space-y-3">
        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Hiring Partners</h4>
        <div className="flex flex-wrap gap-3">
          {companies.map((company, idx) => (
            <span key={idx} className="text-xs font-bold uppercase tracking-widest text-white/60 bg-white/5 px-3 py-1 rounded-md border border-white/10">
              {company}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
});

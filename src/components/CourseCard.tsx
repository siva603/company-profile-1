import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Course } from '../models/types';

interface CourseCardProps {
  course: Course;
  key?: React.Key;
}

export const CourseCard = ({ course }: CourseCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="glass-card group hover-glow"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute bottom-4 left-4">
          <span className="bg-brand-blue text-white text-[10px] font-bold uppercase px-3 py-1 rounded-full tracking-wider">
            {course.level}
          </span>
        </div>
      </div>
      
      <div className="p-6 space-y-4">
        <h3 className="text-xl font-bold uppercase group-hover:text-brand-blue transition-colors">{course.title}</h3>
        <p className="text-white/60 text-sm line-clamp-2">{course.description}</p>
        
        <div className="grid grid-cols-2 gap-2">
          {course.features.slice(0, 4).map((feature, i) => (
            <div key={i} className="flex items-center gap-2 text-[11px] text-white/40 uppercase font-medium">
              <CheckCircle2 size={12} className="text-brand-blue" />
              <span>{feature}</span>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-white/5 flex items-center justify-between">
          <span className="text-xs text-white/40 font-bold uppercase tracking-widest">{course.duration}</span>
          <Link to={`/courses/${course.id}`} className="text-brand-blue font-bold uppercase text-xs flex items-center gap-2 group/btn">
            View Details
            <ArrowRight size={14} className="transition-transform group-hover/btn:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, ArrowRight } from 'lucide-react';
import { Blog } from '../models/types';

interface BlogCardProps {
  blog: Blog;
  key?: React.Key;
}

export const BlogCard = ({ blog }: BlogCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ 
        y: -10,
        scale: 1.02,
        boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
      }}
      className="glass-card group hover-glow transition-all duration-500 overflow-hidden"
    >
      <Link to={`/blogs/${blog.id}`}>
        <div className="relative h-56 overflow-hidden">
          <motion.img
            src={blog.image}
            alt={blog.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute top-4 left-4">
            <span className="bg-primary text-white text-[9px] font-black uppercase px-3 py-1 rounded-full tracking-[0.2em] shadow-lg">
              {blog.tag}
            </span>
          </div>
        </div>
        
        <div className="p-7 space-y-4">
          <div className="flex items-center gap-2 text-white/30 text-[9px] uppercase tracking-[0.2em] font-black">
            <Calendar size={12} className="text-primary" />
            <span>{blog.date}</span>
          </div>
          <h3 className="text-2xl font-black uppercase tracking-tighter leading-tight group-hover:text-primary transition-colors duration-500 line-clamp-2">
            {blog.title}
          </h3>
          <p className="text-white/40 text-sm leading-relaxed line-clamp-2 group-hover:text-white/70 transition-colors duration-500">
            {blog.description}
          </p>
          
          <div className="pt-2 flex items-center gap-2 text-primary font-black uppercase text-[10px] tracking-[0.2em] group/btn">
            <span className="relative">
              Read Article
              <div className="absolute -bottom-1 left-0 w-0 h-px bg-primary group-hover/btn:w-full transition-all duration-500" />
            </span>
            <ArrowRight size={14} className="transition-transform duration-500 group-hover/btn:translate-x-2" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

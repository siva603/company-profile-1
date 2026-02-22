import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../config/utils';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export const SectionTitle = ({ title, subtitle, centered, className }: SectionTitleProps) => {
  return (
    <div className={cn('mb-12', centered && 'text-center', className)}>
      {subtitle && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-brand-blue font-bold uppercase tracking-[0.2em] text-sm mb-4 block"
        >
          {subtitle}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="section-title"
      >
        {title}
      </motion.h2>
      {centered && <div className="w-20 h-1.5 bg-brand-blue mx-auto -mt-4 rounded-full" />}
    </div>
  );
};

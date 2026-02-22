import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { dataService } from '../services/dataService';
import { Course } from '../models/types';
import { SectionTitle } from '../components/SectionTitle';
import { Clock, BookOpen, Award, CheckCircle2, ArrowLeft, Calendar } from 'lucide-react';
import { cn } from '../config/utils';

export const CourseDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      dataService.getCourseById(id).then((data) => {
        setCourse(data || null);
        setLoading(false);
      });
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center space-y-6">
        <h2 className="text-4xl font-bold uppercase">Course Not Found</h2>
        <Link to="/courses" className="btn-primary">Back to Courses</Link>
      </div>
    );
  }

  return (
    <div className="pb-32 space-y-32">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] md:h-[70vh] flex items-center px-6 overflow-hidden py-20 md:py-0">
        <div className="absolute inset-0 z-0">
          <img
            src={course.image}
            className="w-full h-full object-cover opacity-40 scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl space-y-8"
          >
            <Link to="/courses" className="flex items-center gap-2 text-primary font-bold uppercase text-xs tracking-widest hover:gap-4 transition-all w-fit">
              <ArrowLeft size={16} /> Back to Courses
            </Link>
            <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none">
              {course.title}
            </h1>
            <p className="text-lg md:text-xl text-white/70 leading-relaxed max-w-2xl">
              {course.description}
            </p>
            <div className="flex flex-wrap gap-4 md:gap-6 pt-4">
              <div className="flex items-center gap-3 glass-card px-5 py-2 md:px-6 md:py-3">
                <Clock className="text-primary" size={18} />
                <span className="text-[10px] md:text-sm font-bold uppercase tracking-widest">{course.duration}</span>
              </div>
              <div className="flex items-center gap-3 glass-card px-5 py-2 md:px-6 md:py-3">
                <Award className="text-primary" size={18} />
                <span className="text-[10px] md:text-sm font-bold uppercase tracking-widest">{course.level}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Asymmetric Gallery */}
      <section className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionTitle subtitle="Visual Journey" title="Learning Environment" centered />
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 h-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="md:col-span-7 relative overflow-hidden rounded-3xl group aspect-[4/3]"
          >
            <img src={course.galleryImages[0]} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
          </motion.div>
          <div className="md:col-span-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-4 md:gap-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="relative overflow-hidden rounded-3xl group aspect-video md:aspect-auto md:h-full"
            >
              <img src={course.galleryImages[1]} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
            </motion.div>
            <div className="grid grid-cols-2 gap-4 md:gap-6">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="relative overflow-hidden rounded-3xl group aspect-square"
              >
                <img src={course.galleryImages[2]} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="relative overflow-hidden rounded-3xl group aspect-square"
              >
                <img src={course.galleryImages[3]} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Syllabus & Features */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-12"
        >
          <SectionTitle subtitle="Curriculum" title="What You'll Learn" className="mb-0" />
          <div className="grid grid-cols-1 gap-4">
            {course.syllabus.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 glass-card p-6 hover:border-primary/50 transition-colors group"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary transition-colors duration-500 shadow-[0_0_10px_transparent] group-hover:shadow-[0_0_10px_var(--color-primary-glow)]">
                  <BookOpen size={20} className="text-primary group-hover:text-white transition-colors duration-500" />
                </div>
                <span className="text-lg font-bold uppercase tracking-tight group-hover:text-primary transition-colors duration-500">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-12"
        >
          <SectionTitle subtitle="Key Features" title="Why This Course?" className="mb-0" />
          <div className="grid grid-cols-1 gap-6">
            {course.features.map((feature, i) => (
              <div key={i} className="flex items-start gap-4">
                <CheckCircle2 size={24} className="text-primary shrink-0 mt-1" />
                <div>
                  <h4 className="text-xl font-bold uppercase mb-2">{feature}</h4>
                  <p className="text-white/50">Comprehensive training focused on practical implementation and industry standards.</p>
                </div>
              </div>
            ))}
          </div>
          <div className="p-10 bg-primary rounded-3xl space-y-6">
            <h3 className="text-3xl font-bold uppercase">Ready to Enroll?</h3>
            <p className="text-white/80">Join our next batch and accelerate your career with AFSMV Tech Services.</p>
            <Link to="/contact" className="btn-white inline-block w-full text-center">Get Started Now</Link>
          </div>
        </motion.div>
      </section>

      {/* Timeline Animation */}
      <section className="max-w-5xl mx-auto px-6">
        <SectionTitle subtitle="Roadmap" title="Course Timeline" centered />
        <div className="relative pt-10">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-white/10 -translate-x-1/2 hidden md:block" />
          
          <div className="space-y-20">
            {course.timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={cn(
                  "relative flex flex-col md:flex-row items-center gap-8 md:gap-20",
                  i % 2 !== 0 ? "md:flex-row-reverse" : ""
                )}
              >
                <div className="flex-1 text-center md:text-right">
                  {i % 2 === 0 ? (
                    <div className="space-y-2">
                      <span className="text-primary font-black text-2xl">{item.week}</span>
                      <h4 className="text-3xl font-bold uppercase">{item.topic}</h4>
                    </div>
                  ) : <div className="hidden md:block" />}
                </div>

                <div className="w-12 h-12 bg-background border-4 border-primary rounded-full relative z-10 flex items-center justify-center shrink-0">
                  <Calendar size={20} className="text-primary" />
                </div>

                <div className="flex-1 text-center md:text-left">
                  {i % 2 !== 0 ? (
                    <div className="space-y-2">
                      <span className="text-primary font-black text-2xl">{item.week}</span>
                      <h4 className="text-3xl font-bold uppercase">{item.topic}</h4>
                    </div>
                  ) : <div className="hidden md:block" />}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

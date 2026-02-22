import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { SectionTitle } from '../components/SectionTitle';
import { CourseCard } from '../components/CourseCard';
import { dataService } from '../services/dataService';
import { Course } from '../models/types';
import { Search, Filter } from 'lucide-react';

export const Courses = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    dataService.getCourses().then((data) => {
      setCourses(data);
      setFilteredCourses(data);
    });
  }, []);

  useEffect(() => {
    const filtered = courses.filter(course => 
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCourses(filtered);
  }, [searchTerm, courses]);

  return (
    <div className="pb-32 space-y-20">
      {/* Header */}
      <section className="bg-white/5 py-24 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="max-w-2xl space-y-6">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-primary font-bold uppercase tracking-[0.3em] text-sm"
            >
              Our Programs
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl font-bold uppercase"
            >
              Master the <span className="text-primary">In-Demand</span> Skills
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-white/60 leading-relaxed"
            >
              Choose from our wide range of industry-aligned courses and start your journey towards a successful tech career today.
            </motion.p>
          </div>

          <div className="w-full md:w-96 space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
              <input
                type="text"
                placeholder="Search courses..."
                className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-primary transition-colors"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {['All', 'Development', 'AI/ML', 'Data', 'Business'].map((cat) => (
                <button key={cat} className="px-4 py-2 bg-white/5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-primary transition-colors whitespace-nowrap">
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Course Grid */}
      <section className="max-w-7xl mx-auto px-6">
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 space-y-6">
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto">
              <Search size={40} className="text-white/20" />
            </div>
            <h3 className="text-2xl font-bold uppercase">No courses found</h3>
            <p className="text-white/40">Try adjusting your search terms.</p>
            <button 
              onClick={() => setSearchTerm('')}
              className="text-primary font-bold uppercase underline"
            >
              Clear Search
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { SectionTitle } from '../components/SectionTitle';
import { BlogCard } from '../components/BlogCard';
import { dataService } from '../services/dataService';
import { Blog } from '../models/types';

export const Blogs = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);

  useEffect(() => {
    dataService.getBlogs().then(setBlogs);
  }, []);

  return (
    <div className="pb-32 space-y-20">
      <section className="bg-white/5 py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-primary font-bold uppercase tracking-[0.3em] text-sm"
          >
            Insights & News
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl font-bold uppercase"
          >
            The AFSMV <span className="text-primary">Journal</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/60 leading-relaxed"
          >
            Stay updated with the latest trends in technology, career advice, and educational innovations.
          </motion.p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      </section>
    </div>
  );
};

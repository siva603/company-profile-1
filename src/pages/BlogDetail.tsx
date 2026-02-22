import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { dataService } from '../services/dataService';
import { Blog } from '../models/types';
import { ArrowLeft, Calendar, User, Tag, Share2 } from 'lucide-react';

export const BlogDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      dataService.getBlogById(parseInt(id)).then((data) => {
        setBlog(data || null);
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

  if (!blog) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center space-y-6">
        <h2 className="text-4xl font-bold uppercase">Blog Not Found</h2>
        <Link to="/blogs" className="btn-primary">Back to Blogs</Link>
      </div>
    );
  }

  return (
    <div className="pb-32">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-end px-6 overflow-hidden pb-20">
        <div className="absolute inset-0 z-0">
          <img
            src={blog.image}
            className="w-full h-full object-cover opacity-40 scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </div>

        <div className="max-w-4xl mx-auto w-full relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <Link to="/blogs" className="flex items-center gap-2 text-primary font-bold uppercase text-xs tracking-widest hover:gap-4 transition-all w-fit mb-8">
              <ArrowLeft size={16} /> Back to Blogs
            </Link>
            
            <div className="flex flex-wrap gap-4 items-center text-white/40 font-bold uppercase text-xs tracking-widest">
              <div className="flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full">
                <Tag size={12} /> {blog.tag}
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={14} /> {blog.date}
              </div>
              <div className="flex items-center gap-2">
                <User size={14} /> {blog.author}
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none">
              {blog.title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-4xl mx-auto px-6 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-12"
        >
          <div className="prose prose-invert prose-orange max-w-none">
            <p className="text-2xl text-white/80 leading-relaxed font-medium mb-12">
              {blog.description}
            </p>
            <div className="text-xl text-white/60 leading-relaxed space-y-8">
              {blog.content.split('\n').map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="pt-12 border-t border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center font-bold text-xl text-white">
                {blog.author.charAt(0)}
              </div>
              <div>
                <h4 className="font-bold text-white uppercase tracking-tight">{blog.author}</h4>
                <p className="text-xs text-white/40 uppercase tracking-widest">Industry Expert</p>
              </div>
            </div>
            <button className="flex items-center gap-2 text-primary font-bold uppercase text-xs tracking-widest hover:scale-105 transition-transform">
              <Share2 size={16} /> Share Post
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

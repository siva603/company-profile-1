import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SectionTitle } from '../components/SectionTitle';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from 'lucide-react';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your request! Our team will contact you shortly.');
    setFormData({ name: '', email: '', phone: '', course: '', message: '' });
  };

  return (
    <div className="pb-32 space-y-20">
      <section className="bg-white/5 py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-primary font-bold uppercase tracking-[0.3em] text-sm"
          >
            Get In Touch
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl font-bold uppercase"
          >
            Start Your <span className="text-primary">Transformation</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/60 leading-relaxed"
          >
            Have questions? Our team is here to help you choose the right path for your career goals.
          </motion.p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-12 space-y-8"
          >
            <h3 className="text-3xl font-bold uppercase">Send a Request</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40">Full Name</label>
                  <input
                    required
                    type="text"
                    className="w-full bg-white/5 border border-white/10 rounded-lg py-4 px-4 focus:outline-none focus:border-primary transition-colors"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40">Email Address</label>
                  <input
                    required
                    type="email"
                    className="w-full bg-white/5 border border-white/10 rounded-lg py-4 px-4 focus:outline-none focus:border-primary transition-colors"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40">Phone Number</label>
                  <input
                    required
                    type="tel"
                    className="w-full bg-white/5 border border-white/10 rounded-lg py-4 px-4 focus:outline-none focus:border-primary transition-colors"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40">Interested Course</label>
                  <select
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-lg py-4 px-4 focus:outline-none focus:border-primary transition-colors appearance-none"
                    value={formData.course}
                    onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                  >
                    <option value="" disabled className="bg-background">Select a course</option>
                    <option value="java" className="bg-background">Full Stack Java</option>
                    <option value="python" className="bg-background">Full Stack Python</option>
                    <option value="mern" className="bg-background">MERN Stack</option>
                    <option value="ai" className="bg-background">AI & ML</option>
                    <option value="data" className="bg-background">Data Science</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Message (Optional)</label>
                <textarea
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-lg py-4 px-4 focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder="Tell us about your goals..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button type="submit" className="btn-primary w-full flex items-center justify-center gap-3 py-5">
                Submit Request <Send size={20} />
              </button>
            </form>
          </motion.div>

          {/* Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-12"
          >
            <div className="space-y-6">
              <h3 className="text-3xl font-bold uppercase">Contact Information</h3>
              <p className="text-white/60 leading-relaxed">
                Our office is open Monday through Saturday. Feel free to drop by or give us a call during business hours.
              </p>
            </div>

            <div className="space-y-8">
              {[
                { icon: MapPin, title: 'Visit Us', detail: '123 Tech Park, Silicon Valley, Hyderabad, India' },
                { icon: Phone, title: 'Call Us', detail: '+91 98765 43210' },
                { icon: Mail, title: 'Email Us', detail: 'info@afsmvtech.com' },
                { icon: Clock, title: 'Working Hours', detail: 'Mon - Sat: 9:00 AM - 7:00 PM' },
              ].map((item, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ x: 10 }}
                  className="flex gap-6 items-start group cursor-pointer"
                >
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors duration-500 shadow-[0_0_15px_transparent] group-hover:shadow-[0_0_15px_var(--color-primary-glow)]">
                    <item.icon size={24} className="text-primary group-hover:text-white transition-colors duration-500" />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase text-sm tracking-widest mb-1 group-hover:text-primary transition-colors duration-500">{item.title}</h4>
                    <p className="text-white/60 group-hover:text-white transition-colors duration-500">{item.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="glass-card p-8 bg-primary/5 border-primary/20 hover:border-primary transition-all duration-500 group cursor-pointer"
            >
              <div className="flex gap-4 items-center">
                <MessageSquare size={32} className="text-primary group-hover:rotate-12 transition-transform duration-500" />
                <div>
                  <h4 className="font-bold text-xl group-hover:text-primary transition-colors duration-500">Live Chat Support</h4>
                  <p className="text-sm text-white/60">Average response time: 5 minutes</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

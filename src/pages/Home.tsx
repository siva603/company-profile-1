import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Users, GraduationCap, Building2, Award, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionTitle } from '../components/SectionTitle';
import { CourseCard } from '../components/CourseCard';
import { HeroSection } from '../components/HeroSection';
import { dataService } from '../services/dataService';
import { Course, TeamMember } from '../models/types';

export const Home = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [team, setTeam] = useState<TeamMember[]>([]);

  useEffect(() => {
    const loadData = async () => {
      const [coursesData, teamData] = await Promise.all([
        dataService.getCourses(),
        dataService.getTeam(),
      ]);
      setCourses(coursesData.slice(0, 3));
      setTeam(teamData);
    };
    loadData();
  }, []);

  return (
    <div className="space-y-32 pb-32">
      <HeroSection />

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-6">
        <SectionTitle
          subtitle="Our Edge"
          title="Why Choose AFSMV Tech?"
          centered
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: GraduationCap,
              title: 'Industry Curriculum',
              desc: 'Our courses are designed by industry experts to meet current market demands.',
            },
            {
              icon: Users,
              title: 'Expert Mentorship',
              desc: 'Learn from professionals with decades of experience in top tech firms.',
            },
            {
              icon: Building2,
              title: 'Placement Support',
              desc: 'Dedicated placement cell with 500+ corporate tie-ups for your career growth.',
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="glass-card p-10 text-center space-y-6 group hover-glow hover-scale-up"
            >
              <div className="w-20 h-20 bg-brand-blue/10 rounded-2xl flex items-center justify-center mx-auto group-hover:bg-brand-blue transition-colors duration-500">
                <item.icon size={40} className="text-brand-blue group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold uppercase">{item.title}</h3>
              <p className="text-white/50 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Courses */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <SectionTitle
            subtitle="Top Programs"
            title="Featured Courses"
            className="mb-0"
          />
          <Link to="/courses" className="text-brand-blue font-bold uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all">
            View All Courses <ArrowRight size={20} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* About Preview */}
      <section className="bg-white/5 py-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-blue/20 rounded-full blur-3xl" />
            <img
              src="https://picsum.photos/seed/about-preview/800/600"
              className="rounded-2xl shadow-2xl relative z-10"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -right-10 glass-card p-8 z-20 hidden md:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-blue rounded-full flex items-center justify-center">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl">15+ Years</h4>
                  <p className="text-xs uppercase text-white/40 font-bold">Of Excellence</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <SectionTitle
              subtitle="Our Story"
              title="Transforming Lives Through Technology"
              className="mb-0"
            />
            <p className="text-white/60 leading-relaxed text-lg">
              AFSMV Tech Services was founded with a vision to democratize high-quality tech education. We believe that everyone deserves a chance to build a successful career in the digital economy.
            </p>
            <ul className="space-y-4">
              {[
                'Personalized Learning Paths',
                'Hands-on Project Experience',
                'Mock Interviews & Soft Skills',
                'Lifetime Career Support',
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-white/80 font-medium">
                  <CheckCircle2 size={20} className="text-brand-blue" />
                  {item}
                </li>
              ))}
            </ul>
            <Link to="/about" className="btn-primary inline-block">
              Read Our Full Mission
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-brand-blue rounded-3xl p-12 md:p-20 text-center space-y-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <h2 className="text-4xl md:text-6xl font-bold uppercase leading-tight">Ready to Start Your Journey?</h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Join thousands of successful professionals who started their careers with AFSMV Tech Services.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link to="/contact" className="bg-white text-brand-blue font-bold uppercase py-4 px-10 rounded-[8px] hover:scale-105 transition-all shadow-xl">
              Get Free Consultation
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

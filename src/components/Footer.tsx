import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-blue rounded-lg flex items-center justify-center font-bold text-xl">A</div>
            <span className="font-bold text-xl tracking-tighter uppercase">AFSMV Tech</span>
          </Link>
          <p className="text-white/50 text-sm leading-relaxed">
            Empowering the next generation of tech leaders through industry-aligned training and placement excellence.
          </p>
          <div className="flex gap-4">
            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-blue transition-colors">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-bold uppercase mb-6 text-brand-blue">Quick Links</h4>
          <ul className="space-y-4">
            {['Home', 'About', 'Courses', 'Blogs', 'Placements', 'Contact'].map((item) => (
              <li key={item}>
                <Link to={`/${item.toLowerCase() === 'home' ? '' : item.toLowerCase()}`} className="text-white/60 hover:text-white transition-colors text-sm">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold uppercase mb-6 text-brand-blue">Courses</h4>
          <ul className="space-y-4">
            {['Full Stack Java', 'Full Stack Python', 'MERN Stack', 'AI & ML', 'Data Science'].map((item) => (
              <li key={item}>
                <Link to="/courses" className="text-white/60 hover:text-white transition-colors text-sm">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold uppercase mb-6 text-brand-blue">Contact Us</h4>
          <ul className="space-y-4">
            <li className="flex gap-3 text-sm text-white/60">
              <MapPin size={18} className="text-brand-blue shrink-0" />
              <span>123 Tech Park, Silicon Valley, Hyderabad, India</span>
            </li>
            <li className="flex gap-3 text-sm text-white/60">
              <Phone size={18} className="text-brand-blue shrink-0" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex gap-3 text-sm text-white/60">
              <Mail size={18} className="text-brand-blue shrink-0" />
              <span>info@afsmvtech.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-white/5 mt-20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/30 uppercase tracking-widest">
        <p>© 2026 AFSMV Tech Services. All Rights Reserved.</p>
        <div className="flex gap-6">
          <Link to="/policies" className="hover:text-white">Privacy Policy</Link>
          <Link to="/policies" className="hover:text-white">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
};

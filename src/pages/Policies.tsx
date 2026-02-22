import React from 'react';
import { motion } from 'motion/react';

export const Policies = () => {
  return (
    <div className="pb-32 pt-20 px-6">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold uppercase">Policies & <span className="text-primary">Terms</span></h1>
          <p className="text-white/40 uppercase tracking-widest text-sm font-bold">Last Updated: February 21, 2026</p>
        </div>

        <div className="glass-card p-12 space-y-12">
          <section className="space-y-6">
            <h2 className="text-3xl font-bold uppercase text-primary">Privacy Policy</h2>
            <p className="text-white/60 leading-relaxed">
              At AFSMV Tech Services, we are committed to protecting your privacy. This policy outlines how we collect, use, and safeguard your personal information when you use our website and services.
            </p>
            <div className="space-y-4">
              <h3 className="text-xl font-bold uppercase">1. Information Collection</h3>
              <p className="text-white/60">We collect information you provide directly to us, such as when you fill out a contact form, enroll in a course, or subscribe to our newsletter.</p>
              
              <h3 className="text-xl font-bold uppercase">2. Use of Information</h3>
              <p className="text-white/60">We use your information to provide and improve our services, communicate with you, and process your enrollment and placement requests.</p>
            </div>
          </section>

          <div className="h-px bg-white/10" />

          <section className="space-y-6">
            <h2 className="text-3xl font-bold uppercase text-primary">Terms of Service</h2>
            <p className="text-white/60 leading-relaxed">
              By accessing or using AFSMV Tech Services, you agree to be bound by these terms. Please read them carefully.
            </p>
            <div className="space-y-4">
              <h3 className="text-xl font-bold uppercase">1. Enrollment</h3>
              <p className="text-white/60">Enrollment in courses is subject to availability and meeting any specified prerequisites. Fees are non-refundable unless otherwise stated in the specific course agreement.</p>
              
              <h3 className="text-xl font-bold uppercase">2. Code of Conduct</h3>
              <p className="text-white/60">Students are expected to maintain professional conduct during training sessions and interactions with mentors and hiring partners.</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

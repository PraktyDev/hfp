"use client";

import { useState } from 'react';
import { ArrowRight, GraduationCap, Home } from 'lucide-react';
import StudentRegistrationModal from './StudentRegistrationModal';
import HostFamilyRegistrationModal from './HostFamilyRegistrationModal';

const CTA = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHostModalOpen, setIsHostModalOpen] = useState(false);

  return (
    <section className="relative py-24 px-10 overflow-hidden page-bg-gradient transition-colors duration-300">
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-slate-300/20 dark:bg-white/1 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-[1000px] mx-auto relative z-10 text-center">
        <div className="inline-flex px-3 py-1.5 mb-8 rounded-full theme-badge text-[12px] uppercase tracking-[0.04em] font-medium">
          Become a Part
        </div>
        
        <h1 className="text-5xl font-light tracking-[-0.04em] mb-4 heading-gradient">
          Join the Host Family Project
        </h1>
        
        <p className="text-sm md:text-base text-slate-600 dark:text-[#9ea3aa] font-light max-w-2xl mx-auto mb-16 leading-relaxed">
          Are you a student seeking guidance? <br className="hidden md:block" />
          Are you a family willing to mentor and support?
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          {/* Become a Parent Host */}
          <a href="https://forms.gle/skxTahuiNX4Q81mE9" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 cursor-pointer relative px-8 py-4 rounded-full bg-slate-900 dark:bg-[radial-gradient(circle_at_30%_30%,#f0f0f0_0%,#d1d3d6_50%,#a3a5a8_100%)] text-white dark:text-[#111] font-medium transition-all duration-300 hover:scale-105 shadow-md active:scale-95 no-underline">
            <button
              className="flex items-center justify-center w-7 h-7 rounded-full bg-white/10 dark:bg-[#111111] border-none cursor-pointer relative transition-all duration-200 shrink-0"
              aria-label="Become a Parent Host"
            >
              {/* House icon */}
              <svg viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 stroke-white dark:stroke-[#f4f5f6] fill-none">
                <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z" />
                <path d="M9 21V12h6v9" />
              </svg>
            </button>
            <span className="text-[14px] font-medium tracking-[-0.01em]">Become a Parent Host</span>
          </a>

          {/* Student Registration */}
          <a href="https://forms.gle/mHHBmkud39wMQmuS8" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 cursor-pointer relative px-8 py-4 rounded-full bg-black/[0.04] dark:bg-white/2 border border-black/10 dark:border-white/10 text-slate-900 dark:text-white font-medium backdrop-blur-xl transition-all duration-300 hover:bg-black/[0.08] dark:hover:bg-white/5 hover:border-black/20 dark:hover:border-white/20 hover:scale-105 active:scale-95 shadow-sm no-underline">
            <button
              className="flex items-center justify-center w-7 h-7 rounded-full bg-slate-200 dark:bg-[radial-gradient(circle_at_30%_30%,#f0f0f0_0%,#d1d3d6_50%,#a3a5a8_100%)] border-none cursor-pointer relative transition-all duration-200 shrink-0"
              aria-label="Student Registration"
            >
              {/* Mortarboard icon */}
              <svg viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 stroke-slate-900 dark:stroke-[#111] fill-none">
                <path d="M22 10L12 5 2 10l10 5 10-5z" />
                <path d="M6 12.5V17c0 1.657 2.686 3 6 3s6-1.343 6-3v-4.5" />
                <line x1="22" y1="10" x2="22" y2="15" />
              </svg>
            </button>
            <span className="text-[14px] font-medium text-slate-900 dark:text-[#f4f5f6] tracking-[-0.01em]">Student Registration</span>
          </a>
        </div>
      </div>
      
      <StudentRegistrationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <HostFamilyRegistrationModal isOpen={isHostModalOpen} onClose={() => setIsHostModalOpen(false)} />
    </section>
  );
};

export default CTA;
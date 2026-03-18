"use client";

import { useState } from 'react';
import { ArrowRight, GraduationCap, Home } from 'lucide-react';
import StudentRegistrationModal from './StudentRegistrationModal';
import HostFamilyRegistrationModal from './HostFamilyRegistrationModal';

const CTA = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHostModalOpen, setIsHostModalOpen] = useState(false);

  return (
    <section className="relative py-24 px-10 overflow-hidden bg-[#1e1f22]">
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-white/1 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-[1000px] mx-auto relative z-10 text-center">
        <div className="inline-flex px-3 py-1.5 mb-8 rounded-full bg-white/2 border border-white/8 text-[12px] text-[#9ea3aa] uppercase tracking-[0.04em]">
          Become a Part
        </div>
        
        <h1
          className="text-5xl font-light tracking-[-0.04em] mb-4"
          style={{
            background:
              "linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.6) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Join the Host Family Project
        </h1>
        
        <p className="text-sm md:text-base text-[#9ea3aa] font-light max-w-2xl mx-auto mb-16 leading-relaxed">
          Are you a student seeking guidance? <br className="hidden md:block" />
          Are you a family willing to mentor and support?
        </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            {/* Become a Parent Host */}
            <div onClick={() => setIsHostModalOpen(true)} className="group flex items-center gap-2 cursor-pointer relative px-8 py-4 rounded-full bg-[radial-gradient(circle_at_30%_30%,#f0f0f0_0%,#d1d3d6_50%,#a3a5a8_100%)] text-[#111] font-medium transition-all duration-300 hover:scale-105 hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)] active:scale-95">
              <button
                className="flex items-center justify-center w-7 h-7 rounded-full bg-[#111111] border-none cursor-pointer relative transition-all duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] shrink-0
                  shadow-[-4px_-4px_12px_rgba(255,255,255,0.05),8px_8px_24px_rgba(0,0,0,0.4),outset_-2px_-2px_6px_rgba(0,0,0,0.15),inset_2px_2px_6px_rgba(255,255,255,0.9)]
                  group-hover:scale-105 group-hover:shadow-[-4px_-4px_12px_rgba(255,255,255,0.08),12px_12px_32px_rgba(0,0,0,0.5),inset_-2px_-2px_6px_rgba(0,0,0,0.15),outset_2px_2px_6px_rgba(255,255,255,0.9)]
                  active:scale-95 active:shadow-[0px_0px_0px_rgba(255,255,255,0.05),2px_2px_8px_rgba(0,0,0,0.3),inset_-1px_-1px_3px_rgba(0,0,0,0.1),inset_1px_1px_4px_rgba(255,255,255,0.5)]"
                aria-label="Become a Parent Host"
              >
                {/* House icon */}
                <svg viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 stroke-[#f4f5f6] fill-none drop-shadow-[0px_1px_0px_rgba(255,255,255,0.4)]">
                  <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z" />
                  <path d="M9 21V12h6v9" />
                </svg>
              </button>
              <span className="text-[14px] font-medium tracking-[-0.01em] transition-colors duration-200">Become a Parent Host</span>
            </div>

            {/* Student Registration */}
            <div onClick={() => setIsModalOpen(true)} className="group flex items-center gap-2 cursor-pointer relative px-8 py-4 rounded-full bg-white/2 border border-white/10 text-white font-medium backdrop-blur-xl transition-all duration-300 hover:bg-white/5 hover:border-white/20 hover:scale-105 active:scale-95">
              <button
                className="flex items-center justify-center w-7 h-7 rounded-full bg-[radial-gradient(circle_at_30%_30%,#f0f0f0_0%,#d1d3d6_50%,#a3a5a8_100%)] border-none cursor-pointer relative transition-all duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] shrink-0
                  shadow-[-4px_-4px_12px_rgba(255,255,255,0.05),8px_8px_24px_rgba(0,0,0,0.4),inset_-2px_-2px_6px_rgba(0,0,0,0.15),inset_2px_2px_6px_rgba(255,255,255,0.9)]
                  group-hover:scale-105 group-hover:shadow-[-4px_-4px_12px_rgba(255,255,255,0.08),12px_12px_32px_rgba(0,0,0,0.5),inset_-2px_-2px_6px_rgba(0,0,0,0.15),inset_2px_2px_6px_rgba(255,255,255,0.9)]
                  active:scale-95 active:shadow-[0px_0px_0px_rgba(255,255,255,0.05),2px_2px_8px_rgba(0,0,0,0.3),inset_-1px_-1px_3px_rgba(0,0,0,0.1),inset_1px_1px_4px_rgba(255,255,255,0.5)]"
                aria-label="Student Registration"
              >
                {/* Mortarboard icon */}
                <svg viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 stroke-[#111] fill-none drop-shadow-[0px_1px_0px_rgba(255,255,255,0.4)]">
                  <path d="M22 10L12 5 2 10l10 5 10-5z" />
                  <path d="M6 12.5V17c0 1.657 2.686 3 6 3s6-1.343 6-3v-4.5" />
                  <line x1="22" y1="10" x2="22" y2="15" />
                </svg>
              </button>
              <span className="text-[14px] font-medium text-[#f4f5f6] tracking-[-0.01em] transition-colors duration-200 group-hover:text-white">Student Registration</span>
            </div>
          </div>
      </div>
      
      <StudentRegistrationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <HostFamilyRegistrationModal isOpen={isHostModalOpen} onClose={() => setIsHostModalOpen(false)} />
    </section>
  );
};

export default CTA;
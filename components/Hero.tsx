"use client";

import { useState } from "react";
import StudentRegistrationModal from "./StudentRegistrationModal";
import HostFamilyRegistrationModal from "./HostFamilyRegistrationModal";

const CardNode = ({
  className = "",
  style,
  imageUrl = "/images/host-dad-daughter.jpg",
}: {
  className?: string;
  style?: React.CSSProperties;
  imageUrl?: string;
}) => {
  return (
    <div
      className={`absolute group bg-white/80 dark:bg-white/5 backdrop-blur-md saturate-150 border border-black/10 dark:border-white/10 border-t-white/90 dark:border-t-white/20 rounded-full shadow-[0_12px_24px_rgba(0,0,0,0.08)] dark:shadow-[0_12px_24px_rgba(0,0,0,0.3)] flex items-center justify-center z-2 transition-all duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] w-36 h-36 md:w-40 md:h-40 p-1.5 hover:border-black/20 dark:hover:border-white/30 hover:scale-110 hover:shadow-[0_24px_48px_rgba(0,0,0,0.15)] dark:hover:shadow-[0_24px_48px_rgba(0,0,0,0.4)] ${className}`}
      style={style}
    >
      <img src={imageUrl} alt="Connected Person" className="w-full h-full object-cover rounded-full pointer-events-none" />
    </div>
  );
};

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHostModalOpen, setIsHostModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col overflow-hidden font-sans text-slate-900 dark:text-[#f4f5f6] page-bg-gradient transition-colors duration-300">
      <style dangerouslySetInnerHTML={{ __html: `
        .insight-core-ring::before {
          content: '';
          position: absolute;
          inset: -12px;
          border-radius: 50%;
          border: 1px solid currentColor;
          opacity: 0.15;
          animation: pulse-ring 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        
        .preserve-3d { transform-style: preserve-3d; }
        .card-hover:hover { transform: translateY(-8px) translateZ(40px); }
      `}} />

      <main className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] max-w-[1600px] mx-auto w-full px-8 lg:px-20 pt-[120px] pb-10 gap-10 lg:gap-20">
        <section className="flex flex-col justify-center relative z-10">
          <div className="inline-flex mx-auto md:mx-0 items-center px-3 py-1.5 bg-black/[0.04] dark:bg-white/2 border border-black/[0.08] dark:border-white/6 rounded-full text-[14px] text-slate-600 dark:text-[#9ea3aa] mb-6 w-fit tracking-[0.04em] uppercase font-medium">
            CHAPEL OF THE RESURRECTION • UI
          </div>
          <h1 className="text-center md:text-left text-5xl lg:text-[72px] leading-[1.05] font-light tracking-[-0.04em] mb-6 heading-gradient">
            Host Family Project
          </h1>
          <p className="text-lg leading-normal text-slate-600 dark:text-[#9ea3aa] font-medium max-w-[480px] mb-12 tracking-[-0.01em] text-center md:text-left">
            {/* A Ministry of the Women’s Fellowship <br />Strengthening students through Christian mentorship, family warmth, and lasting relationships. */}
            The project of women’s fellowship to strengthen <br />students through Christian mentorship, family warmth, and lasting relationships.
          </p>
          <div className="flex flex-col md:flex-row gap-5 items-center justify-center md:justify-start">
            {/* Become a Parent Host */}
            <a href="https://forms.gle/skxTahuiNX4Q81mE9" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 cursor-pointer px-8 py-4 rounded-full bg-black/[0.03] dark:bg-white/2 border border-black/10 dark:border-white/10 hover:bg-black/[0.06] dark:hover:bg-white/5 hover:border-black/20 dark:hover:border-white/20 transition-all duration-200 shadow-sm no-underline">
              <button
                className="flex items-center justify-center w-7 h-7 rounded-full bg-[radial-gradient(circle_at_30%_30%,#ffffff_0%,#e2e8f0_50%,#94a3b8_100%)] dark:bg-[radial-gradient(circle_at_30%_30%,#f0f0f0_0%,#d1d3d6_50%,#a3a5a8_100%)] border-none cursor-pointer relative transition-all duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] shrink-0
                  shadow-[0_2px_6px_rgba(0,0,0,0.15)] dark:shadow-[-4px_-4px_12px_rgba(255,255,255,0.05),8px_8px_24px_rgba(0,0,0,0.4),inset_-2px_-2px_6px_rgba(0,0,0,0.15),inset_2px_2px_6px_rgba(255,255,255,0.9)]
                  group-hover:scale-105
                  active:scale-95"
                aria-label="Become a Parent Host"
              >
                {/* House icon */}
                <svg viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 stroke-slate-900 dark:stroke-[#111] fill-none drop-shadow-[0px_1px_0px_rgba(255,255,255,0.4)]">
                  <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z" />
                  <path d="M9 21V12h6v9" />
                </svg>
              </button>
              <span className="text-[14px] font-medium text-slate-800 dark:text-[#f4f5f6] tracking-[-0.01em] transition-colors duration-200 group-hover:text-slate-950 dark:group-hover:text-white">Become a Parent Host</span>
            </a>

            {/* Student Registration */}
            <a href="https://forms.gle/mHHBmkud39wMQmuS8" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 cursor-pointer px-8 py-4 rounded-full bg-black/[0.03] dark:bg-white/2 border border-black/10 dark:border-white/10 hover:bg-black/[0.06] dark:hover:bg-white/5 hover:border-black/20 dark:hover:border-white/20 transition-all duration-200 shadow-sm no-underline">
              <button
                className="flex items-center justify-center w-7 h-7 rounded-full bg-[radial-gradient(circle_at_30%_30%,#ffffff_0%,#e2e8f0_50%,#94a3b8_100%)] dark:bg-[radial-gradient(circle_at_30%_30%,#f0f0f0_0%,#d1d3d6_50%,#a3a5a8_100%)] border-none cursor-pointer relative transition-all duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] shrink-0
                  shadow-[0_2px_6px_rgba(0,0,0,0.15)] dark:shadow-[-4px_-4px_12px_rgba(255,255,255,0.05),8px_8px_24px_rgba(0,0,0,0.4),inset_-2px_-2px_6px_rgba(0,0,0,0.15),inset_2px_2px_6px_rgba(255,255,255,0.9)]
                  group-hover:scale-105
                  active:scale-95"
                aria-label="Student Registration"
              >
                {/* Mortarboard icon */}
                <svg viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 stroke-slate-900 dark:stroke-[#111] fill-none drop-shadow-[0px_1px_0px_rgba(255,255,255,0.4)]">
                  <path d="M22 10L12 5 2 10l10 5 10-5z" />
                  <path d="M6 12.5V17c0 1.657 2.686 3 6 3s6-1.343 6-3v-4.5" />
                  <line x1="22" y1="10" x2="22" y2="15" />
                </svg>
              </button>
              <span className="text-[14px] font-medium text-slate-800 dark:text-[#f4f5f6] tracking-[-0.01em] transition-colors duration-200 group-hover:text-slate-950 dark:group-hover:text-white">Student Registration</span>
            </a>
          </div>
        </section>

        <section className="relative flex items-center justify-center perspective:[distant] min-h-[450px] sm:min-h-[500px] md:min-h-0 w-full overflow-hidden md:overflow-visible">
          <div className="relative w-full h-full preserve-3d max-md:scale-[0.85] sm:max-md:scale-100 md:transform-[rotateY(-15deg)_rotateX(5deg)] max-md:transform-[rotateY(-5deg)_rotateX(5deg)]">
            <svg
              className="absolute inset-0 w-full h-full z-1"
              style={{ transform: "translateZ(0)" }}
              viewBox="0 0 600 600"
              preserveAspectRatio="xMidYMid slice"
            >
              <path d="M160 120 C 300 120, 200 300, 300 300" className="fill-none stroke-black/5 dark:stroke-white/5 stroke-[8px] blur-xs" />
              <path d="M160 120 C 300 120, 200 300, 300 300" className="fill-none stroke-slate-400/40 dark:stroke-white/15 stroke-[1.5px] animate-flow" strokeDasharray="6 6" />
              
              <path d="M130 420 C 250 420, 200 300, 300 300" className="fill-none stroke-black/5 dark:stroke-white/5 stroke-[8px] blur-xs" />
              <path d="M130 420 C 250 420, 200 300, 300 300" className="fill-none stroke-slate-400/40 dark:stroke-white/15 stroke-[1.5px] animate-flow" strokeDasharray="6 6" />
              
              <path d="M410 150 C 350 150, 400 300, 300 300" className="fill-none stroke-black/5 dark:stroke-white/5 stroke-[8px] blur-xs" />
              <path d="M410 150 C 350 150, 400 300, 300 300" className="fill-none stroke-slate-400/40 dark:stroke-white/15 stroke-[1.5px] animate-flow" strokeDasharray="6 6" />
              
              <path d="M440 480 C 350 480, 400 300, 300 300" className="fill-none stroke-black/5 dark:stroke-white/5 stroke-[8px] blur-xs" />
              <path d="M440 480 C 350 480, 400 300, 300 300" className="fill-none stroke-slate-400/40 dark:stroke-white/15 stroke-[1.5px] animate-flow" strokeDasharray="6 6" />
            </svg>

            <CardNode imageUrl="/images/host-dad-daughter.jpg" className="card-hover animate-float-1 hidden md:flex" style={{ top: "10%", left: "10%" }} />
            <CardNode imageUrl="/images/host-mum-son.jpg" className="card-hover animate-float-2 hidden md:flex" style={{ top: "60%", left: "5%" }} />
            <CardNode imageUrl="/images/host-dad-daughter-campus.jpg" className="card-hover animate-float-3 hidden md:flex" style={{ top: "15%", right: "15%" }} />
            <CardNode imageUrl="/images/host-mum-son.jpg" className="card-hover animate-float-4 hidden md:flex" style={{ top: "70%", right: "10%" }} />
            
            {/* Mobile cards */}
            <CardNode imageUrl="/images/host-dad-daughter.jpg" className="card-hover animate-float-1 md:hidden flex" style={{ top: "0%", left: "0%" }} />
            <CardNode imageUrl="/images/host-mum-son.jpg" className="card-hover animate-float-2 md:hidden flex" style={{ top: "70%", right: "0%" }} />
            <CardNode imageUrl="/images/host-dad-daughter-campus.jpg" className="card-hover animate-float-3 md:hidden flex" style={{ top: "70%", left: "0%" }} />
            <CardNode imageUrl="/images/host-mum-son.jpg" className="card-hover animate-float-4 md:hidden flex" style={{ top: "0%", right: "0%" }} />

            <div className="absolute top-1/2 left-1/2 w-[100px] h-[100px] md:w-[140px] md:h-[140px] rounded-full bg-white/60 dark:bg-white/3 border border-black/8 dark:border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.08)] dark:shadow-[0_32px_64px_rgba(0,0,0,0.4)] flex items-center justify-center z-10"
                 style={{ transform: "translate(-50%, -50%) translateZ(80px)" }}>
              <div className="insight-core-ring w-[60px] h-[60px] md:w-[80px] md:h-[80px] rounded-full bg-[radial-gradient(circle_at_30%_30%,#ffffff_0%,#e2e8f0_60%,#94a3b8_100%)] dark:bg-[radial-gradient(circle_at_30%_30%,#f0f0f0_0%,#d1d3d6_60%,#a3a5a8_100%)] flex items-center justify-center relative shadow-[0_4px_16px_rgba(0,0,0,0.15)] dark:shadow-[-4px_-4px_12px_rgba(255,255,255,0.05),8px_8px_24px_rgba(0,0,0,0.3),inset_-2px_-2px_6px_rgba(0,0,0,0.2),inset_2px_2px_6px_rgba(255,255,255,0.9)]">
                <svg viewBox="0 0 24 24" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 md:w-8 md:h-8 stroke-slate-900 dark:stroke-[#111] fill-none drop-shadow-[0px_1px_0px_rgba(255,255,255,0.5)]">
                  {/* vertical bar */}
                  <line x1="12" y1="3" x2="12" y2="21" />
                  {/* horizontal crossbar */}
                  <line x1="6" y1="8" x2="18" y2="8" />
                </svg>
              </div>
            </div>
          </div>
        </section>
      </main>

      <StudentRegistrationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <HostFamilyRegistrationModal isOpen={isHostModalOpen} onClose={() => setIsHostModalOpen(false)} />
    </div>
  );
}
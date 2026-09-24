"use client";

import { useState } from "react";
import TestimonyModal from "../../components/TestimonyModal";


interface Source {
  name: string;
  note: string;
  role: string;
}

interface SourceCardProps {
  name: string;
  note: string;
  role: string;
}

const SourceCard = ({ name, note, role }: SourceCardProps) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={[
        "relative overflow-hidden flex flex-col justify-between items-start gap-3 rounded-3xl px-6 py-10 cursor-pointer",
        "border transition-all duration-400 ease-[cubic-bezier(0.2,0.8,0.2,1)]",
        "bg-white/70 dark:bg-white/3 shadow-[0_10px_30px_rgba(15,23,42,0.04)] dark:shadow-[0_20px_40px_rgba(0,0,0,0.2)]",
        hovered
          ? "bg-white/95 dark:bg-white/6 border-black/15 dark:border-white/20 shadow-[0_20px_40px_rgba(15,23,42,0.08)] dark:shadow-[0_20px_40px_rgba(0,0,0,0.3)] -translate-y-2 scale-[1.02]"
          : "border-black/8 dark:border-white/8 border-t-white/90 dark:border-t-white/15",
      ].join(" ")}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
      }}
    >
      {/* note */}
      <p className="text-sm md:text-base font-light leading-relaxed text-slate-600 dark:text-[#9ea3aa] md:max-w-[240px]">
        {note}
      </p>
      <div className="flex flex-col gap-3">
        {/* Label */}
        <span className="text-base font-semibold tracking-[0.05em] uppercase text-slate-900 dark:text-white/70">
            {name}
        </span>
        <p className="text-xs md:text-sm -mt-3 font-light leading-relaxed text-slate-500 dark:text-[#9ea3aa]">
            {role}
        </p>
      </div>
    </div>
  );
};

const page = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isTestimonyModalOpen, setIsTestimonyModalOpen] = useState(false);

  const images = [
    "/images/host-dad-daughter.jpg",
    "/images/host-mum-son.jpg",
    "/images/host-dad-daughter-campus.jpg",
    "/images/host-mum-son.jpg",
    "/images/host-dad-daughter.jpg",
    "/images/host-dad-daughter-campus.jpg",
  ];

  const sources: Source[] = [
    { 
      name: "Oluwatosin Adebayo", 
      note: "The Host Family Project gave me a home away from home. My host parents not only prayed with me but became my family. I still visit them even after graduation.", 
      role: "Student • 2022"
    },
    { 
      name: "Dr. Funke Oladele", 
      note: "Watching our student grow in faith and academics has been one of the greatest joys. The relationships built here are truly eternal.", 
      role: "Host Parent • 2018"
    },
    { 
      name: "Chinedu Okoro", 
      note: "My host family helped me through difficult times. Their wisdom and prayers shaped who I am today. I am forever grateful to the Chapel.", 
      role: "Alumni • 2019"
    },
  ];

  return (
    <div className="min-h-screen overflow-hidden flex flex-col text-slate-900 dark:text-[#f4f5f6] page-bg-gradient transition-colors duration-300">
      <style>{`
        @keyframes slideUp {
          from { transform: translateY(40px); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        .slide-up { animation: slideUp 0.6s cubic-bezier(0.2, 0.8, 0.2, 1); }
      `}</style>

      <main className="px-0 md:px-20 pt-20 md:container md:mx-auto w-full">
        {/* Detail card */}
        <div className="slide-up relative rounded-none md:rounded-[48px] px-6 py-8 md:p-16 backdrop-blur-2xl">
          {/* Header row */}
          <div className="flex flex-col justify-between items-start mb-4 md:mb-8 gap-5 md:gap-0 w-full">
            {/* Left: badge + title + tags */}
            <div className="w-full">
              <div className="inline-flex px-3 py-1.5 mb-6 rounded-full theme-badge text-[10px] uppercase tracking-[0.04em] font-medium">
                REAL STORIES • REAL IMPACT
              </div>

              <div className="w-full flex flex-col md:flex-row gap-5 md:gap-4 items-start md:items-center justify-between mb-8 md:mb-10">
                <h1 className="text-3xl md:text-5xl font-light leading-[1.1] tracking-[-0.03em] md:max-w-[800px] heading-gradient">
                  Stories of Impact
                </h1>

                {/* <button onClick={() => setIsTestimonyModalOpen(true)} className="w-fit md:w-auto shrink-0 px-4 md:px-6 py-2.5 md:py-3 rounded-full bg-slate-900 text-white dark:bg-white/2 dark:border dark:border-white/8 dark:text-[#f4f5f6] hover:bg-slate-800 dark:hover:bg-white/8 text-[11px] md:text-[12px] uppercase tracking-[0.05em] font-medium shadow-sm transition-colors cursor-pointer">
                  Share Your Story
                </button> */}
              </div>

            {/* Source grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full">
                {sources.map(({ name, note, role }, i) => (
                    <SourceCard
                      key={i}
                      name={name}
                      note={note}
                      role={role}
                    />
                ))}
            </div>
            </div>
              <div className="w-full flex items-center justify-between mt-5 md:mt-16 mb-2 md:mb-10">
                <h1 className="text-3xl md:text-5xl font-light leading-[1.1] tracking-[-0.03em] max-w-[800px] heading-gradient">
                  Moments of Fellowship
                </h1>
              </div>

              {/* Image Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 w-full">
                {images.map((src, idx) => (
                  <div 
                    key={idx} 
                    className="relative aspect-4/3 rounded-2xl md:rounded-[32px] overflow-hidden cursor-pointer group bg-black/[0.04] dark:bg-white/5 border border-black/8 dark:border-white/5 shadow-sm"
                    onClick={() => setSelectedImage(src)}
                  >
                    <div className="absolute inset-0 bg-black/10 dark:bg-black/20 group-hover:bg-transparent transition-colors duration-300 z-10" />
                    <img 
                      src={src} 
                      alt={`Fellowship moment ${idx + 1}`} 
                      className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
                    />
                  </div>
                ))}
              </div>

          </div>
        </div>
      </main>

      {/* Fullscreen Image Modal */}
      <div 
        className={`fixed inset-0 z-200 flex items-center justify-center bg-black/80 dark:bg-[#111111]/90 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${selectedImage ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setSelectedImage(null)}
      >
        <div 
          className={`relative w-full max-w-5xl h-dvh md:h-auto max-h-[90vh] p-4 md:p-8 flex items-center justify-center transition-transform duration-500 delay-100 ${selectedImage ? 'scale-100 translate-y-0' : 'scale-95 translate-y-8'}`}
          onClick={(e) => e.stopPropagation()}
        >
          <button 
            className="absolute top-6 right-6 md:top-2 md:right-2 w-10 h-10 bg-white/20 hover:bg-white/30 border border-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10 cursor-pointer"
            onClick={() => setSelectedImage(null)}
            aria-label="Close modal"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
          
          {selectedImage && (
            <img 
              src={selectedImage} 
              alt="Enlarged view" 
              className="max-w-full max-h-[85vh] object-contain rounded-2xl md:rounded-[32px] shadow-[0_32px_64px_rgba(0,0,0,0.5)] border border-white/10"
            />
          )}
        </div>
      </div>

      <TestimonyModal isOpen={isTestimonyModalOpen} onClose={() => setIsTestimonyModalOpen(false)} />
    </div>
  )
}

export default page
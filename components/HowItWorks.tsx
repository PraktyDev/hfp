"use client";

import { BookOpen, Heart, UsersRound } from "lucide-react";
import Link from "next/link";
import { useState } from "react";


interface Source {
  name: string;
  note: string;
  icon: React.ReactNode;
}

interface SourceCardProps {
  name: string;
  note: string;
  icon: React.ReactNode;
}

const SourceCard = ({ name, note, icon }: SourceCardProps) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={[
        "relative overflow-hidden flex flex-col items-center gap-3 rounded-3xl px-6 py-10 cursor-pointer",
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
      {/* Icon box */}
      <div className="w-16 h-16 rounded-[18px] bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-800 dark:text-white/80">
        {icon}
      </div>

      {/* Label */}
      <span className="text-base md:text-lg font-medium tracking-[0.05em] uppercase text-slate-900 dark:text-white/70">
        {name}
      </span>
      {/* note */}
      <p className="text-sm md:text-base font-light leading-relaxed text-slate-600 dark:text-[#9ea3aa] max-w-[240px]">
        {note}
      </p>
    </div>
  );
};

// --- Main Component ---

export default function HowItWorks() {
  const sources: Source[] = [
    { 
      name: "Mentorship First", 
      note: "Your primary role is guidance. Financial needs are handled discreetly by the Women’s Fellowship.", 
      icon: <UsersRound className="w-8 h-8 text-slate-700 dark:text-white/70" /> 
    },
    { 
      name: "Holistic Support", 
      note: "Nurture spiritual, emotional, and moral growth throughout the student's academic journey.", 
      icon: <Heart className="w-8 h-8 text-slate-700 dark:text-white/70" /> 
    },
    { 
      name: "Faithful Legacy", 
      note: "Build lasting bonds that transcend graduation, creating a true family rooted in Christian love.", 
      icon: <BookOpen className="w-8 h-8 text-slate-700 dark:text-white/70" /> 
    },
  ];

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center overflow-hidden page-bg-gradient-center text-slate-900 dark:text-[#f4f5f6] transition-colors duration-300">
      {/* Main content */}
      <main className="relative flex-1 flex flex-col items-center justify-center w-full max-w-[900px] px-10 py-10 text-center z-10">
        {/* Orb background */}
        <div
          className="absolute w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none bg-[radial-gradient(circle,rgba(15,23,42,0.03)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(255,255,255,0.03)_0%,transparent_70%)]"
        />

        <h1 className="text-4xl md:text-5xl font-light tracking-[-0.04em] mb-4 heading-gradient">
          How It Works
        </h1>
        <p className="text-slate-500 dark:text-[#9ea3aa] text-sm md:text-lg font-light mb-8 md:mb-16">
          CHRIST CENTERED • SIMPLE • SUPPORTIVE
        </p>

        {/* Source grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {sources.map(({ name, note, icon }, i) => (
            <SourceCard
              key={i}
              name={name}
              note={note}
              icon={icon}
            />
          ))}
        </div>

        <div className="mt-10 md:mt-15">
          <Link href={'/how-it-works'} className="mt-6 px-6 py-3 rounded-full bg-black/[0.04] dark:bg-white/2 border border-black/10 dark:border-white/8 hover:bg-black/[0.08] dark:hover:bg-white/8 text-[12px] text-slate-700 dark:text-[#9ea3aa] uppercase tracking-[0.04em] font-medium transition-all duration-200">Find Out More</Link>
        </div>
      </main>
    </div>
  );
}
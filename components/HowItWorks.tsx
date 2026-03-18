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
        "bg-white/3",
        hovered
          ? "bg-white/6 border-white/20 shadow-[0_20px_40px_rgba(0,0,0,0.3)] -translate-y-2 scale-[1.02]"
          : "border-t-white/15 border-white/8",
      ].join(" ")}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
      }}
    >
      {/* Icon box */}
      <div className="w-16 h-16 rounded-[18px] bg-white/3 flex items-center justify-center">
        {icon}
      </div>

      {/* Label */}
      <span className="text-base md:text-lg font-medium tracking-[0.05em] uppercase text-white/60">
        {name}
      </span>
      {/* note */}
      <p className="text-sm md:text-base font-light leading-relaxed text-[#9ea3aa] max-w-[240px]">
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
      icon: <UsersRound className="w-8 h-8 text-white/70" /> 
    },
    { 
      name: "Holistic Support", 
      note: "Nurture spiritual, emotional, and moral growth throughout the student's academic journey.", 
      icon: <Heart className="w-8 h-8 text-white/70" /> 
    },
    { 
      name: "Faithful Legacy", 
      note: "Build lasting bonds that transcend graduation, creating a true family rooted in Christian love.", 
      icon: <BookOpen className="w-8 h-8 text-white/70" /> 
    },
  ];

    //   { name: "No Financial Commitment", note: "The main role of host parents is mentorship. Any financial needs are handled directly by the Women’s Fellowship.", icon: <UsersRound /> },
    // { name: "Mentorship & Guidance", note: "Host parents offer spiritual, emotional, and moral support throughout the student’s academic journey.", icon: <Heart /> },
    // { name: "Lifelong Bonds", note: "Relationships formed here often continue long after graduation, becoming a true family in Christ.", icon: <BookOpen /> },

  return (
    <div
      className="relative min-h-screen w-full flex flex-col items-center overflow-hidden"
      style={{
        backgroundColor: "#1e1f22",
        backgroundImage:
          "radial-gradient(circle at 50% 0%, #383a40 0%, transparent 60%), linear-gradient(180deg, #1e1f22 0%, #111111 100%)",
        color: "#f4f5f6",
        fontFamily: "'Inter', -apple-system, sans-serif",
        WebkitFontSmoothing: "antialiased",
      }}
    >
      {/* Main content */}
      <main className="relative flex-1 flex flex-col items-center justify-center w-full max-w-[900px] px-10 py-10 text-center z-10">
        {/* Orb background */}
        <div
          className="absolute w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)",
          }}
        />

        <h1
          className="text-4xl md:text-5xl font-light tracking-[-0.04em] mb-4"
          style={{
            background:
              "linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.6) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          How It Works
        </h1>
        <p className="text-[#9ea3aa] text-sm md:text-lg font-light mb-8 md:mb-16">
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
          <Link href={'/how-it-works'} className="mt-6 px-6 py-3 rounded-full bg-white/2 border hover:bg-white/8 border-white/8 text-[12px] text-[#9ea3aa] uppercase tracking-[0.04em]">Find Out More</Link>
        </div>
      </main>
    </div>
  );
}
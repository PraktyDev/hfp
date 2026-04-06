"use client";

import { useState } from "react";
import StudentRegistrationModal from "../../components/StudentRegistrationModal";
import HostFamilyRegistrationModal from "../../components/HostFamilyRegistrationModal";

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 13l4 4L19 7" />
  </svg>
);

const StarIcon = () => (
  <svg viewBox="0 0 24 24" className="w-3 h-3" fill="currentColor">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);



// --- List Item ---

interface ListItemProps {
  text: string;
  variant: "check" | "star";
}

const ListItem = ({ text, variant }: ListItemProps) => (
  <li className="flex gap-4 items-start">
    <div
      className={[
        "mt-0.5 w-5 h-5 shrink-0 rounded flex items-center justify-center",
        variant === "check"
          ? "bg-white/10 text-[#f4f5f6]"
          : "bg-white/6 text-[#9ea3aa]",
      ].join(" ")}
    >
      {variant === "check" ? <CheckIcon /> : <StarIcon />}
    </div>
    <span className="text-[#9ea3aa] text-sm leading-relaxed">{text}</span>
  </li>
);


export default function page() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHostModalOpen, setIsHostModalOpen] = useState(false);

  const hostItems = [
    "Offering Christian guidance",
    "Encouraging spiritual and academic growth",
    "Providing emotional and moral support",
    "Engaging with the student periodically",
    "Building a relationship that may continue beyond graduation",
  ];

  const studentItems = [
    "Communicate respectfully and regularly",
    "Uphold good conduct",
    "Honour agreed meeting times or visits",
    "Take mentorship seriously",
    "Value the relationship beyond graduation",
  ];

  return (
    <div
      className="min-h-screen overflow-x-hidden text-[#f4f5f6]"
      style={{
        backgroundColor: "#1e1f22",
        backgroundImage:
          "radial-gradient(circle at 50% 0%, #383a40 0%, transparent 60%), linear-gradient(180deg, #1e1f22 0%, #111111 100%)",
        fontFamily: "'Inter', -apple-system, sans-serif",
        WebkitFontSmoothing: "antialiased",
      }}
    >
      <div className="max-w-[1100px] mx-auto px-4 md:px-10 pt-[140px] pb-20">

        {/* Page Header */}
        <div className="max-w-2xl mb-20">
          <div className="inline-flex px-3 py-1.5 mb-5 rounded-full bg-white/2 border border-white/6 text-[11px] text-[#9ea3aa] tracking-wide uppercase">
            Guidance for All
          </div>
          <h1
            className="text-[52px] font-light tracking-[-0.04em] leading-[1.1] mb-5"
            style={{
              background:
                "linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.55) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            How the Host Family Project Works
          </h1>
          <p className="text-lg text-[#9ea3aa] font-light">
            The Host Family Project is built on Christian mentorship, mutual respect, and support.
          </p>
        </div>

        {/* Two-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* ── Host Families card ── */}
          <div className="flex flex-col gap-8 rounded-3xl p-10 border border-t-white/15 border-white/8 bg-white/3 backdrop-blur-[20px]">
            <div>
              <div className="text-[11px] uppercase tracking-[0.08em] text-[#9ea3aa] mb-2">
                For Host Families
              </div>
              <h2 className="text-3xl font-light text-[#f4f5f6] tracking-tight">
                Role of Host Families
              </h2>
            </div>

            {/* Clarification note */}
            <div className="px-5 py-4 rounded-2xl bg-white/3 border border-white/6 text-sm text-[#9ea3aa]">
              <span className="text-[#f4f5f6] font-medium">Important:</span>{" "}
              {/* Host parents are{" "}
              <span className="font-bold text-white/70">not</span> expected to
              provide financial support. */}
              Host parents are{" "}
              <span className="font-bold text-white/70">not</span> compelled to provide financial support; they should however free to do so if having the means. In addition, as may be required, they are to please guide the Host child(ren) to official and legitimate channels of support in the Chapel eg Chapel Welfare fund for Students, Women's Fellowship purse, Chapel Societies, or individuals (including the host parents themselves) of favourable disposition. They may also guide the host child to access support from students Welfare programs of the University eg students work study scheme. They may also link the host child(ren) with individuals or organisations that offer part time jobs that will not hinder their academic performance. 
            </div>

            <ul className="space-y-5">
              {hostItems.map((item, i) => (
                <ListItem key={i} text={item} variant="check" />
              ))}
            </ul>
          </div>

          {/* ── Students column ── */}
          <div className="flex flex-col gap-8">

            {/* Students card */}
            <div className="flex flex-col gap-8 rounded-3xl p-10 border border-t-white/15 border-white/8 bg-white/3 backdrop-blur-[20px]">
              <div>
                <div className="text-[11px] uppercase tracking-[0.08em] text-[#9ea3aa] mb-2">
                  For Students
                </div>
                <h2 className="text-3xl font-light text-[#f4f5f6] tracking-tight">
                  Expectations for Students
                </h2>
              </div>

              <ul className="space-y-5">
                {studentItems.map((item, i) => (
                  <ListItem key={i} text={item} variant="star" />
                ))}
              </ul>
            </div>

            {/* Matching process card — featured (slightly brighter) */}
            <div className="rounded-3xl p-10 border border-white/15 bg-white/3 backdrop-blur-[20px]">
              <h3 className="text-[11px] uppercase tracking-[0.08em] text-[#9ea3aa] mb-3">
                The Matching Process
              </h3>
              <p className="text-[#9ea3aa] text-sm leading-relaxed">
                Matches are made based on information provided in the registration
                forms, shared interests, family availability and feedback from the
                committee.
              </p>
              <div className="mt-6 text-xs bg-white/4 border border-white/6 px-5 py-4 rounded-2xl text-[#9ea3aa]">
                Once matched, both parties will be introduced formally by the
                project coordinator.
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-10">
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
    </div>
  );
}
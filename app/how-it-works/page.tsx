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
          ? "bg-slate-200 dark:bg-white/10 text-slate-800 dark:text-[#f4f5f6]"
          : "bg-slate-100 dark:bg-white/6 text-slate-600 dark:text-[#9ea3aa]",
      ].join(" ")}
    >
      {variant === "check" ? <CheckIcon /> : <StarIcon />}
    </div>
    <span className="text-slate-600 dark:text-[#9ea3aa] text-sm leading-relaxed">{text}</span>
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
    <div className="min-h-screen overflow-x-hidden text-slate-900 dark:text-[#f4f5f6] page-bg-gradient-center transition-colors duration-300">
      <div className="max-w-[1100px] mx-auto px-4 md:px-10 pt-[140px] pb-20">

        {/* Page Header */}
        <div className="max-w-2xl mb-20">
          <div className="inline-flex px-3 py-1.5 mb-5 rounded-full theme-badge text-[11px] tracking-wide uppercase font-medium">
            Guidance for All
          </div>
          <h1 className="text-[52px] font-light tracking-[-0.04em] leading-[1.1] mb-5 heading-gradient">
            How the Host Family Project Works
          </h1>
          <p className="text-lg text-slate-600 dark:text-[#9ea3aa] font-light">
            The Host Family Project is built on Christian mentorship, mutual respect, and support.
          </p>
        </div>

        {/* Two-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* ── Host Families card ── */}
          <div className="flex flex-col gap-8 rounded-3xl p-10 theme-card">
            <div>
              <div className="text-[11px] uppercase tracking-[0.08em] text-slate-500 dark:text-[#9ea3aa] mb-2 font-medium">
                For Host Families
              </div>
              <h2 className="text-3xl font-light text-slate-900 dark:text-[#f4f5f6] tracking-tight">
                Role of Host Families
              </h2>
            </div>

            {/* Clarification note */}
            <div className="px-5 py-4 rounded-2xl bg-black/[0.03] dark:bg-white/3 border border-black/8 dark:border-white/6 text-sm text-slate-600 dark:text-[#9ea3aa]">
              <span className="text-slate-900 dark:text-[#f4f5f6] font-medium">Important:</span>{" "}
              Host parents are{" "}
              <span className="font-bold text-slate-800 dark:text-white/70">not</span> compelled to provide financial support; they should however be free to do so if having the means. In addition, as may be required, they are to please guide the Host child(ren) to official and legitimate channels of support in the Chapel eg Chapel Welfare fund for Students, Women's Fellowship purse, Chapel Societies, or individuals (including the host parents themselves) of favourable disposition. They may also guide the host child to access support from students Welfare programs of the University eg students work study scheme. They may also link the host child(ren) with individuals or organisations that offer part time jobs that will not hinder their academic performance. 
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
            <div className="flex flex-col gap-8 rounded-3xl p-10 theme-card">
              <div>
                <div className="text-[11px] uppercase tracking-[0.08em] text-slate-500 dark:text-[#9ea3aa] mb-2 font-medium">
                  For Students
                </div>
                <h2 className="text-3xl font-light text-slate-900 dark:text-[#f4f5f6] tracking-tight">
                  Expectations for Students
                </h2>
              </div>

              <ul className="space-y-5">
                {studentItems.map((item, i) => (
                  <ListItem key={i} text={item} variant="star" />
                ))}
              </ul>
            </div>

            {/* Matching process card */}
            <div className="rounded-3xl p-10 theme-card">
              <h3 className="text-[11px] uppercase tracking-[0.08em] text-slate-500 dark:text-[#9ea3aa] mb-3 font-medium">
                The Matching Process
              </h3>
              <p className="text-slate-600 dark:text-[#9ea3aa] text-sm leading-relaxed">
                Matches are made based on information provided in the registration
                forms, shared interests, family availability and feedback from the
                committee.
              </p>
              <div className="mt-6 text-xs bg-black/[0.03] dark:bg-white/4 border border-black/8 dark:border-white/6 px-5 py-4 rounded-2xl text-slate-600 dark:text-[#9ea3aa]">
                Once matched, both parties will be introduced formally by the
                project coordinator.
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-16">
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
    </div>
  );
}
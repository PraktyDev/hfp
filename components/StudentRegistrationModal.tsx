"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

interface StudentRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function StudentRegistrationModal({ isOpen, onClose }: StudentRegistrationModalProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    department: "",
    reason: "",
  });

  // Prevent scrolling on body when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would handle the submission to a backend here
    console.log("Form Submitted", formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-10">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div 
        className="relative w-full max-w-lg bg-white/95 dark:bg-[#1e1f22]/95 backdrop-blur-2xl border border-black/10 dark:border-white/10 rounded-2xl shadow-[0_20px_80px_rgba(0,0,0,0.25)] dark:shadow-[0_0_80px_rgba(0,0,0,0.6)] z-10 animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto overscroll-contain [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-black/10 dark:[&::-webkit-scrollbar-thumb]:bg-white/10 hover:[&::-webkit-scrollbar-thumb]:bg-black/20 dark:hover:[&::-webkit-scrollbar-thumb]:bg-white/20 [&::-webkit-scrollbar-thumb]:rounded-full"
        role="dialog"
        aria-modal="true"
      >
        <div className="flex flex-col p-6 sm:p-8">
          {/* Header */}
          <div className="mb-8 pr-12">
            <h2 className="text-3xl font-light tracking-[-0.02em] text-slate-900 dark:text-[#f4f5f6] mb-1.5">
              Student Registration
            </h2>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5 shadow-[inset_0_1px_0_0_rgba(0,0,0,0.05)] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] pt-5 border-t border-black/10 dark:border-white/10">
              <label htmlFor="fullName" className="text-[11px] font-semibold text-slate-500 dark:text-[#9ea3aa] px-1 uppercase tracking-[0.05em]">Full Name</label>
              <input 
                id="fullName"
                type="text" 
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full bg-black/[0.03] dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3.5 text-slate-900 dark:text-[#f4f5f6] placeholder-slate-400 dark:placeholder-white/20 focus:outline-none focus:border-black/30 dark:focus:border-white/30 focus:bg-black/[0.05] dark:focus:bg-white/10 transition-all font-light"
                placeholder="Enter your full name"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-5">
              <div className="flex flex-col gap-1.5 flex-1">
                <label htmlFor="email" className="text-[11px] font-semibold text-slate-500 dark:text-[#9ea3aa] px-1 uppercase tracking-[0.05em]">Email Address</label>
                <input 
                  id="email"
                  type="email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-black/[0.03] dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3.5 text-slate-900 dark:text-[#f4f5f6] placeholder-slate-400 dark:placeholder-white/20 focus:outline-none focus:border-black/30 dark:focus:border-white/30 focus:bg-black/[0.05] dark:focus:bg-white/10 transition-all font-light"
                  placeholder="you@example.com"
                />
              </div>

              <div className="flex flex-col gap-1.5 flex-1">
                <label htmlFor="phone" className="text-[11px] font-semibold text-slate-500 dark:text-[#9ea3aa] px-1 uppercase tracking-[0.05em]">Phone Number</label>
                <input 
                  id="phone"
                  type="tel" 
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-black/[0.03] dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3.5 text-slate-900 dark:text-[#f4f5f6] placeholder-slate-400 dark:placeholder-white/20 focus:outline-none focus:border-black/30 dark:focus:border-white/30 focus:bg-black/[0.05] dark:focus:bg-white/10 transition-all font-light"
                  placeholder="+234..."
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="department" className="text-[11px] font-semibold text-slate-500 dark:text-[#9ea3aa] px-1 uppercase tracking-[0.05em]">Department / Course</label>
              <input 
                id="department"
                type="text" 
                required
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="w-full bg-black/[0.03] dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3.5 text-slate-900 dark:text-[#f4f5f6] placeholder-slate-400 dark:placeholder-white/20 focus:outline-none focus:border-black/30 dark:focus:border-white/30 focus:bg-black/[0.05] dark:focus:bg-white/10 transition-all font-light"
                placeholder="Your department or course of study"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="reason" className="text-[11px] font-semibold text-slate-500 dark:text-[#9ea3aa] px-1 uppercase tracking-[0.05em]">Why do you want to join?</label>
              <textarea 
                id="reason"
                required
                rows={4}
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                className="w-full bg-black/[0.03] dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3.5 text-slate-900 dark:text-[#f4f5f6] placeholder-slate-400 dark:placeholder-white/20 focus:outline-none focus:border-black/30 dark:focus:border-white/30 focus:bg-black/[0.05] dark:focus:bg-white/10 transition-all resize-none font-light"
                placeholder="Briefly explain your reasons..."
              />
            </div>

            <div className="mt-4 flex flex-col sm:flex-row gap-3 pt-4 border-t border-black/10 dark:border-white/10">
              <button 
                type="submit"
                className="flex-1 px-6 py-4 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-black font-semibold hover:bg-slate-800 dark:hover:bg-[#e2e2e2] transition-colors shadow-md dark:shadow-[0_4px_14px_rgba(255,255,255,0.15)] flex items-center justify-center gap-2"
              >
                SUBMIT APPLICATION
                <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-white dark:stroke-black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </form>

          {/* Close button top right */}
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2.5 rounded-full bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 shadow-sm transition-all duration-200 hover:scale-105 group"
            aria-label="Close modal"
          >
            <X className="w-4 h-4 text-slate-500 dark:text-[#9ea3aa] group-hover:text-slate-900 dark:group-hover:text-white transition-colors" />
          </button>
        </div>
      </div>
    </div>
  );
}

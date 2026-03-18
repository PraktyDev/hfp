"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

interface HostFamilyRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HostFamilyRegistrationModal({ isOpen, onClose }: HostFamilyRegistrationModalProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    homeAddress: "",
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
    console.log("Host Family Form Submitted", formData);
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
        className="relative w-full max-w-lg bg-[#1e1f22]/90 backdrop-blur-2xl border border-white/10 rounded-none shadow-[0_0_80px_rgba(0,0,0,0.6)] z-10 animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto overscroll-contain [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-white/10 hover:[&::-webkit-scrollbar-thumb]:bg-white/20 [&::-webkit-scrollbar-thumb]:rounded-full"
        role="dialog"
        aria-modal="true"
      >
        <div className="flex flex-col p-6 sm:p-8">
          {/* Header */}
          <div className="mb-8 pr-12">
            <h2 className="text-3xl font-light tracking-[-0.02em] text-[#f4f5f6] mb-1.5">
              Host Family Registration
            </h2>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] pt-5 border-t border-white/10">
              <label htmlFor="fullNameHost" className="text-[11px] font-semibold text-[#9ea3aa] px-1 uppercase tracking-[0.05em]">Full Name</label>
              <input 
                id="fullNameHost"
                type="text" 
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-[#f4f5f6] placeholder-white/20 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all font-light"
                placeholder="Your full name"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-5">
              <div className="flex flex-col gap-1.5 flex-1">
                <label htmlFor="emailHost" className="text-[11px] font-semibold text-[#9ea3aa] px-1 uppercase tracking-[0.05em]">Email</label>
                <input 
                  id="emailHost"
                  type="email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-[#f4f5f6] placeholder-white/20 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all font-light"
                  placeholder="you@email.com"
                />
              </div>

              <div className="flex flex-col gap-1.5 flex-1">
                <label htmlFor="phoneHost" className="text-[11px] font-semibold text-[#9ea3aa] px-1 uppercase tracking-[0.05em]">Phone</label>
                <input 
                  id="phoneHost"
                  type="tel" 
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-[#f4f5f6] placeholder-white/20 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all font-light"
                  placeholder="+234"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="homeAddress" className="text-[11px] font-semibold text-[#9ea3aa] px-1 uppercase tracking-[0.05em]">Home Address / Area in UI</label>
              <input 
                id="homeAddress"
                type="text" 
                required
                value={formData.homeAddress}
                onChange={(e) => setFormData({ ...formData, homeAddress: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-[#f4f5f6] placeholder-white/20 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all font-light"
                placeholder="Staff quarters / Bodija"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="reasonHost" className="text-[11px] font-semibold text-[#9ea3aa] px-1 uppercase tracking-[0.05em]">Why do you want to join?</label>
              <textarea 
                id="reasonHost"
                required
                rows={4}
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-[#f4f5f6] placeholder-white/20 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all resize-none font-light"
                placeholder="Tell us more..."
              />
            </div>

            <div className="mt-4 flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/10">
              <button 
                type="submit"
                className="flex-1 px-6 py-4 rounded-xl bg-white text-black font-semibold hover:bg-[#e2e2e2] transition-colors shadow-[0_4px_14px_rgba(255,255,255,0.15)] flex items-center justify-center gap-2"
              >
                SUBMIT APPLICATION
                <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </form>

          {/* Close button top right */}
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 shadow-[0_2px_8px_rgba(0,0,0,0.2)] transition-all duration-200 hover:scale-105 group"
            aria-label="Close modal"
          >
            <X className="w-4 h-4 text-[#9ea3aa] group-hover:text-white transition-colors" />
          </button>
        </div>
      </div>
    </div>
  );
}

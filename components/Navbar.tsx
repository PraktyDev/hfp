"use client";

import React, { useState } from "react";
import Link from "next/link";

import { usePathname } from "next/navigation";

const NavLink = ({ children, href, onClick }: { children: React.ReactNode; href: string, onClick?: () => void }) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`text-[13px] transition-colors duration-200 hover:text-[#f4f5f6] ${isActive ? "text-[#f4f5f6] font-medium drop-shadow-[0_2px_4px_rgba(255,255,255,0.2)]" : "text-[#9ea3aa] font-normal"}`}
    >
      {children}
    </Link>
  );
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 flex items-center justify-between gap-8 py-3 px-6 bg-white/3 backdrop-blur-xl saturate-120 border border-white/8 border-t-white/15 rounded-full z-100 shadow-[0_8px_32px_rgba(0,0,0,0.1)] w-[calc(100%-48px)] md:min-w-4xl md:w-auto transition-all duration-300">
      <Link href={'/'} className="font-semibold text-[14px] tracking-[-0.02em] flex items-center gap-2 text-[#f4f5f6]">
        <span className="block w-3 h-3 rounded-full bg-[linear-gradient(135deg,#f0f0f0,#a3a5a8)] shadow-[inset_0_1px_1px_#fff,0_1px_3px_rgba(0,0,0,0.5)] shrink-0" />
        HFP
      </Link>
      
      {/* Desktop Menu */}
      <div className="hidden md:flex gap-6 whitespace-nowrap">
        <NavLink href="/">Home</NavLink>
        <NavLink href="/about">About</NavLink>
        <NavLink href="/how-it-works">How it works</NavLink>
        <NavLink href="/testimonies">Testimonies</NavLink>
      </div>

      {/* Mobile Hamburger Button */}
      <button 
        className="md:hidden flex flex-col justify-center items-center w-6 h-6 gap-[4px] relative z-101"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Menu"
      >
        <span className={`block w-5 h-[2px] bg-[#f4f5f6] rounded-full transition-transform duration-300 ${isOpen ? "translate-y-[6px] rotate-45" : ""}`} />
        <span className={`block w-5 h-[2px] bg-[#f4f5f6] rounded-full transition-opacity duration-300 ${isOpen ? "opacity-0" : ""}`} />
        <span className={`block w-5 h-[2px] bg-[#f4f5f6] rounded-full transition-transform duration-300 ${isOpen ? "-translate-y-[6px] -rotate-45" : ""}`} />
      </button>

      {/* Mobile Dropdown Menu */}
      <div className={`absolute top-full left-0 right-0 mt-4 bg-[#1e1f22]/95 backdrop-blur-xl saturate-150 border border-white/8 rounded-2xl p-6 flex flex-col gap-5 transform transition-all duration-300 origin-top shadow-2xl md:hidden ${isOpen ? "opacity-100 scale-y-100 pointer-events-auto" : "opacity-0 scale-y-95 pointer-events-none"}`}> 
        <NavLink href="/" onClick={() => setIsOpen(false)}>Home</NavLink>
        <NavLink href="/about" onClick={() => setIsOpen(false)}>About</NavLink>
        <NavLink href="/how-it-works" onClick={() => setIsOpen(false)}>How it works</NavLink>
        <NavLink href="/testimonies" onClick={() => setIsOpen(false)}>Testimonies</NavLink>
      </div>
    </nav>
  );
}

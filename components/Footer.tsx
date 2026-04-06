import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full overflow-hidden bg-[#111111] pt-20 pb-10 border-t border-white/10 z-10 font-sans">
      {/* Background ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full container mx-auto h-[300px] -translate-y-1/2 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 pb-16">
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-5 flex flex-col items-start pr-0 md:pr-10">
            <Link href="/" className="font-semibold text-[18px] tracking-[-0.02em] flex items-center gap-3 text-[#f4f5f6] mb-6">
              <span className="block w-4 h-4 rounded-full bg-[linear-gradient(135deg,#f0f0f0,#a3a5a8)] shadow-[inset_0_1px_1px_#fff,0_1px_3px_rgba(0,0,0,0.5)] shrink-0" />
              Host Family Project
            </Link>
            <p className="text-[#9ea3aa] text-[14px] md:text-base font-light leading-relaxed mb-6">
              A Ministry of the Women’s Fellowship, Chapel of the Resurrection, UI.<br/>
              Building Christ-centred relationships between families and students since 2011.
            </p>
            <p className="italic text-white/50 font-serif mb-8 text-lg">Faith. Family. Fellowship.</p>
            
            <div className="flex gap-4">
              <Link href="https://www.facebook.com" target="_blank" aria-label="Facebook" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#9ea3aa] hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.1)]">
                <Facebook className="w-4 h-4" />
              </Link>
              <Link href="https://www.instagram.com" target="_blank" aria-label="Instagram" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#9ea3aa] hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.1)]">
                <Instagram className="w-4 h-4" />
              </Link>
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="col-span-1 md:col-span-3 flex flex-col md:pl-8">
            <h3 className="text-[#f4f5f6] text-[15px] font-medium tracking-wide mb-6">Quick Links</h3>
            <ul className="flex flex-col gap-4">
              <li><Link href="/" className="text-[#9ea3aa] text-[14px] font-light hover:text-white hover:translate-x-1 inline-block transition-all duration-200">Home</Link></li>
              <li><Link href="/about" className="text-[#9ea3aa] text-[14px] font-light hover:text-white hover:translate-x-1 inline-block transition-all duration-200">About</Link></li>
              <li><Link href="/how-it-works" className="text-[#9ea3aa] text-[14px] font-light hover:text-white hover:translate-x-1 inline-block transition-all duration-200">How It Works</Link></li>
              <li><Link href="/testimonies" className="text-[#9ea3aa] text-[14px] font-light hover:text-white hover:translate-x-1 inline-block transition-all duration-200">Testimonies</Link></li>
            </ul>
          </div>
          
          {/* Contact / The Chapel */}
          <div className="col-span-1 md:col-span-4 flex flex-col">
            <h3 className="text-[#f4f5f6] text-[15px] font-medium tracking-wide mb-6">The Chapel</h3>
            <div className="flex flex-col gap-4 mb-6">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-white/50 shrink-0 mt-0.5" />
                <span className="text-[#9ea3aa] text-[14px] font-light leading-relaxed">
                  Chapel of the Resurrection<br />
                  University of Ibadan<br />
                  Ibadan, Nigeria
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-white/50 shrink-0" />
                <a href="mailto:info@chapelui.com" className="text-[#9ea3aa] text-[14px] font-light hover:text-white transition-colors duration-200">
                  contact@hostfamilyproject.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-white/50 shrink-0" />
                <a href="tel:+2348033272111" className="text-[#9ea3aa] text-[14px] font-light hover:text-white transition-colors duration-200">
                  +234 803 327 2111
                </a>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-white/5">
              <span className="block text-[11px] font-semibold tracking-wider text-white/40 uppercase mb-1">
                2025 Coordinator
              </span>
              <span className="text-[#f4f5f6] text-[14px] font-regular">
                Dr. Aderonke B. Ajav
              </span>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between border-t border-white/10 pt-8 mt-2 pb-2 gap-4 md:gap-0">
          <p className="text-[#9ea3aa] text-[13px] font-light text-center md:text-left">
            &copy; {currentYear} Host Family Project. All rights reserved.
          </p>
          <p className="text-[#9ea3aa] text-[13px] font-light text-center md:text-right">
            Founded 2011 · Revived 2025
          </p>
        </div>
      </div>
    </footer>
  );
}

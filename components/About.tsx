'use client'
import { Home } from "lucide-react";
import { useRouter } from "next/navigation";

export default function About() {
  const router = useRouter();

  return (
    <div className="min-h-screen overflow-hidden flex flex-col text-slate-900 dark:text-[#f4f5f6] page-bg-gradient transition-colors duration-300">
      <style>{`
        @keyframes slideUp {
          from { transform: translateY(40px); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        .slide-up { animation: slideUp 0.6s cubic-bezier(0.2, 0.8, 0.2, 1); }
      `}</style>

      <main className="flex-1 px-4 md:px-20 py-10 md:py-20 max-w-[1200px] mx-auto w-full flex flex-col gap-12">
        {/* Detail card */}
        <div className="slide-up relative rounded-2xl md:rounded-[48px] p-8 md:p-16 backdrop-blur-2xl theme-card">
          {/* Header row */}
          <div className="flex flex-col md:flex-row justify-between items-start mb-4 md:mb-8 gap-10 md:gap-0">
            {/* Left: badge + title + tags */}
            <div>
              <div className="inline-flex px-3 py-1.5 mb-6 rounded-full theme-badge text-[12px] uppercase tracking-[0.04em] font-medium">
                EST. 2011 • REVIVED 2025
              </div>

              <h1 className="text-4xl md:text-5xl font-light leading-[1.1] tracking-[-0.03em] mb-6 max-w-[800px] heading-gradient">
                Our Story
              </h1>

              <p className="text-sm md:text-base text-slate-600 dark:text-[#9ea3aa] font-light max-w-xl tracking-normal leading-7 text-justify md:text-left">
                The Host Family Project began in 2011 following a heartfelt
                recommendation from two respected elders; Professor (Mrs.)
                Adeyinka Gladys Falusi and Professor (Mrs.) Ifeoma
                Isiugo-Abanihe.<br /> The Chapel adopted the idea, and since then, the
                Project has nurtured many meaningful student-family
                relationships. Revived in 2025, the project continues with
                renewed strength and purpose.
              </p>
              <button onClick={() => router.push('/about')} className="mt-6 px-6 py-3 rounded-full bg-black/[0.04] dark:bg-white/2 border border-black/10 dark:border-white/8 hover:bg-black/[0.08] dark:hover:bg-white/8 text-[12px] text-slate-700 dark:text-[#9ea3aa] uppercase tracking-[0.04em] font-medium cursor-pointer transition-all duration-200">
                Read More
              </button>
            </div>

            {/* Right: Tagline Card */}
            <div className="flex flex-col items-center justify-center p-10 rounded-[32px] bg-white/70 dark:bg-white/3 backdrop-blur-2xl border border-black/8 dark:border-white/8 border-t-white/90 dark:border-t-white/15 shadow-[0_20px_40px_rgba(0,0,0,0.06)] dark:shadow-[0_20px_40px_rgba(0,0,0,0.2)] md:max-w-[280px] self-center gap-6 text-center transition-all duration-500 hover:bg-white/90 dark:hover:bg-white/5 hover:border-black/15 dark:hover:border-white/20 hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(0,0,0,0.12)] dark:hover:shadow-[0_30px_60px_rgba(0,0,0,0.4)] relative overflow-hidden group">
              {/* Subtle background glow */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(15,23,42,0.04)_0%,transparent_70%)] dark:bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.08)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-linear-to-br dark:from-white/10 dark:to-white/2 flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.08)] relative z-10 ring-1 ring-black/10 dark:ring-white/10 group-hover:ring-black/20 dark:group-hover:ring-white/20 transition-all duration-500">
                <Home className="w-8 h-8 text-slate-800 dark:text-white/80 group-hover:text-slate-950 dark:group-hover:text-white transition-colors duration-500" />
              </div>
              
              <div className="relative z-10 mt-2">
                <span className="absolute -top-10 md:-top-12 -left-3 md:-left-8 text-8xl md:text-9xl font-serif select-none text-slate-300 dark:text-white/20">“</span>
                
                <blockquote className="text-3xl lg:text-4xl font-light italic leading-tight text-center relative z-10 px-2 heading-gradient">
                  A Home away from home
                </blockquote>
                
                <span className="absolute -bottom-16 md:-bottom-20 right-8 md:-right-4 text-8xl md:text-9xl font-serif select-none text-slate-300 dark:text-white/20">”</span>
              </div>
              
              <div className="h-[2px] w-12 bg-gradient-to-r from-transparent via-slate-300 dark:via-white/30 to-transparent mt-6 relative z-10" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}


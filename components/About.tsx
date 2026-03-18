'use client'
import { Home } from "lucide-react";
import { useRouter } from "next/navigation";

export default function About() {
  const router = useRouter();

  return (
    <div
      className="min-h-screen overflow-hidden flex flex-col text-[#f4f5f6]"
      style={{
        backgroundColor: "#1e1f22",
        backgroundImage:
          "radial-gradient(circle at 0% 0%, #383a40 0%, transparent 50%), radial-gradient(circle at 100% 100%, #383a40 0%, transparent 50%), linear-gradient(135deg, #1e1f22 0%, #111111 100%)",
        fontFamily: "'Inter', -apple-system, sans-serif",
        WebkitFontSmoothing: "antialiased",
      }}
    >
      <style>{`
        @keyframes slideUp {
          from { transform: translateY(40px); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        .slide-up { animation: slideUp 0.6s cubic-bezier(0.2, 0.8, 0.2, 1); }
      `}</style>

      <main className="flex-1 px-4 md:px-20 py-10 md:py-20 max-w-[1200px] mx-auto w-full flex flex-col gap-12">
        {/* Detail card */}
        <div className="slide-up relative rounded-2xl md:rounded-[48px] p-8 md:p-16 backdrop-blur-2xl border border-t-white/15 border-white/8 bg-white/3 shadow-[0_40px_80px_rgba(0,0,0,0.3)]">
          {/* Header row */}
          <div className="flex flex-col md:flex-row justify-between items-start mb-4 md:mb-8 gap-10 md:gap-0">
            {/* Left: badge + title + tags */}
            <div>
              <div className="inline-flex px-3 py-1.5 mb-6 rounded-full bg-white/2 border border-white/8 text-[12px] text-[#9ea3aa] uppercase tracking-[0.04em]">
                EST. 2011 • REVIVED 2025
              </div>

              <h1
                className="text-4xl md:text-5xl font-light leading-[1.1] tracking-[-0.03em] mb-6 max-w-[800px]"
                style={{
                  background:
                    "linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.6) 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Our Story
              </h1>

              <p className="text-sm md:text-base text-[#9ea3aa] font-light max-w-xl tracking-normal leading-7 text-justify md:text-left">
                The Host Family Project began in 2011 following a heartfelt
                recommendation from two respected elders — Professor (Mrs.)
                Adeyinka Gladys Falusi and Professor (Mrs.) Ifeoma
                Isiugo-Abanihe.<br /> The Chapel adopted the idea, and since then, the
                Project has nurtured many meaningful student-family
                relationships. Revived in 2025, the project continues with
                renewed strength and purpose.
              </p>
              <button onClick={() => router.push('/about')} className="mt-6 px-6 py-3 rounded-full bg-white/2 border hover:bg-white/8 border-white/8 text-[12px] text-[#9ea3aa] uppercase tracking-[0.04em]">Read More</button>
            </div>

            {/* Right: Tagline Card */}
            <div className="flex flex-col items-center justify-center p-10 rounded-[32px] bg-white/3 backdrop-blur-2xl border border-white/8 border-t-white/15 shadow-[0_20px_40px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.1)] md:max-w-[280px] self-center gap-6 text-center transition-all duration-500 hover:bg-white/5 hover:border-white/20 hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.2)] relative overflow-hidden group">
              {/* Subtle background glow */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.08)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-white/10 to-white/2 flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_4px_12px_rgba(0,0,0,0.2)] relative z-10 ring-1 ring-white/10 group-hover:ring-white/20 transition-all duration-500">
                <Home className="w-8 h-8 text-white/80 group-hover:text-white transition-colors duration-500" />
              </div>
              
              <div className="relative z-10 mt-2">
                <span className="absolute -top-10 md:-top-12 -left-3 md:-left-8 text-8xl md:text-9xl font-serif select-none" style={{
                  background: "linear-gradient(180deg, rgba(255,255,255,0.2) 0%, transparent 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}>“</span>
                
                <blockquote className="text-3xl lg:text-4xl font-light italic leading-tight text-center relative z-10 px-2 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]" style={{
                  background: "linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.7) 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}>
                  A Home away from home
                </blockquote>
                
                <span className="absolute -bottom-16 md:-bottom-20 right-8 md:-right-4 text-8xl md:text-9xl font-serif select-none" style={{
                  background: "linear-gradient(0deg, rgba(255,255,255,0.2) 0%, transparent 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}>”</span>
              </div>
              
              <div className="h-[2px] w-12 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.3)_50%,transparent_100%)] mt-6 relative z-10" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

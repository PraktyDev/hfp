"use client";

import { Heart, Gift, Landmark, Sparkles, Users, Palette, TreePine, BookOpen, GraduationCap } from "lucide-react";
import Link from "next/link";

const supportItems = [
  {
    icon: Gift,
    title: "Scholarships",
    desc: "Sponsor a student's academic journey through scholarship contributions.",
  },
  {
    icon: Heart,
    title: "Monetary Support",
    desc: "Every financial gift helps sustain and expand the Host Family Project.",
  },
  {
    icon: Sparkles,
    title: "Gifts & Provisions",
    desc: "Material gifts, care packages, and provisions for students in need.",
  },
];

const activities = [
  {
    icon: BookOpen,
    title: "Capacity Building",
    desc: "Workshops and seminars to equip students with life skills and knowledge.",
  },
  {
    icon: GraduationCap,
    title: "Skill Acquisition",
    desc: "Practical training sessions in vocational and entrepreneurial skills.",
  },
  {
    icon: TreePine,
    title: "Picnics & Outings",
    desc: "Fun-filled social gatherings that foster bonding between families and students.",
  },
  {
    icon: Users,
    title: "Mentorship Sessions",
    desc: "One-on-one and group mentoring for academic and spiritual growth.",
  },
  {
    icon: Palette,
    title: "Creative Programmes",
    desc: "Arts, talent showcases, and creative expression to build confidence.",
  },
];

export default function SupportAndActivities() {
  return (
    <section
      className="relative py-24 px-4 md:px-10 overflow-hidden"
      style={{
        backgroundColor: "#1e1f22",
        backgroundImage:
          "radial-gradient(circle at 20% 80%, #383a40 0%, transparent 50%), radial-gradient(circle at 80% 20%, #2a2b2f 0%, transparent 50%), linear-gradient(180deg, #1e1f22 0%, #111111 100%)",
        fontFamily: "'Inter', -apple-system, sans-serif",
      }}
    >
      {/* Background orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/1 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex px-3 py-1.5 mb-6 rounded-full bg-white/2 border border-white/8 text-[12px] text-[#9ea3aa] uppercase tracking-[0.04em]">
            Get Involved
          </div>
          <h2
            className="text-4xl md:text-5xl font-light tracking-[-0.04em] mb-4"
            style={{
              background:
                "linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.6) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Support &amp; Activities
          </h2>
          <p className="text-sm md:text-base text-[#9ea3aa] font-light max-w-2xl mx-auto leading-relaxed">
            Partner with us through generous giving, or join our enriching programmes
            designed to build, inspire, and connect.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* LEFT COLUMN — Benefactors & Giving */}
          <div className="flex flex-col gap-6">
            <div className="rounded-[32px] p-8 md:p-10 bg-white/3 backdrop-blur-2xl border border-white/8 border-t-white/15 shadow-[0_20px_40px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.1)] relative overflow-hidden group transition-all duration-500 hover:bg-white/5 hover:border-white/20">
              {/* Glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[400px] h-[200px] bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06)_0%,transparent_70%)] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-linear-to-br from-white/10 to-white/2 flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_4px_12px_rgba(0,0,0,0.2)] ring-1 ring-white/10">
                    <Heart className="w-5 h-5 text-white/80" />
                  </div>
                  <h3 className="text-xl font-medium tracking-[-0.01em] bg-[linear-gradient(180deg,#ffffff_0%,rgba(255,255,255,0.5)_100%)] bg-clip-text text-transparent">
                    Benefactors &amp; Gifts
                  </h3>
                </div>

                <p className="text-[14px] text-[#9ea3aa] font-light leading-relaxed mb-6">
                  Your generous contributions make the Host Family Project possible.
                  Consider supporting through any of the following:
                </p>

                <div className="space-y-4">
                  {supportItems.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-4 p-4 rounded-2xl bg-white/3 border border-white/8 hover:bg-white/5 hover:border-white/15 transition-all duration-300"
                    >
                      <div className="w-9 h-9 shrink-0 rounded-xl bg-linear-to-br from-white/8 to-white/2 flex items-center justify-center ring-1 ring-white/10">
                        <item.icon className="w-4 h-4 text-white/70" />
                      </div>
                      <div>
                        <h4 className="text-[14px] font-medium text-[#f4f5f6] mb-1">{item.title}</h4>
                        <p className="text-[13px] text-[#9ea3aa] font-light leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bank Account Details Card */}
            <div className="rounded-[32px] p-8 md:p-10 bg-white/3 backdrop-blur-2xl border border-white/8 border-t-white/15 shadow-[0_20px_40px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.1)] relative overflow-hidden group transition-all duration-500 hover:bg-white/5 hover:border-white/20">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[400px] h-[200px] bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06)_0%,transparent_70%)] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-linear-to-br from-white/10 to-white/2 flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_4px_12px_rgba(0,0,0,0.2)] ring-1 ring-white/10">
                    <Landmark className="w-5 h-5 text-white/80" />
                  </div>
                  <h3 className="text-xl font-medium tracking-[-0.01em] bg-[linear-gradient(180deg,#ffffff_0%,rgba(255,255,255,0.5)_100%)] bg-clip-text text-transparent">
                    Bank Details
                  </h3>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-col gap-1 p-5 rounded-2xl bg-white/3 border border-white/8">
                    <span className="text-[11px] text-[#6b7078] uppercase tracking-[0.06em]">Account Name</span>
                    <span className="text-[15px] text-[#f4f5f6] font-medium">Chapel of the Resurrection Women&apos;s Fellowship</span>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-1 flex flex-col gap-1 p-5 rounded-2xl bg-white/3 border border-white/8">
                      <span className="text-[11px] text-[#6b7078] uppercase tracking-[0.06em]">Bank</span>
                      <span className="text-[15px] text-[#f4f5f6] font-medium">First Bank</span>
                    </div>
                    <div className="flex-1 flex flex-col gap-1 p-5 rounded-2xl bg-white/3 border border-white/8">
                      <span className="text-[11px] text-[#6b7078] uppercase tracking-[0.06em]">Account Number</span>
                      <span className="text-[15px] text-[#f4f5f6] font-medium tracking-wider">0123456789</span>
                    </div>
                  </div>
                </div>

                <p className="mt-6 text-[13px] text-[#9ea3aa] font-light leading-relaxed italic">
                  &ldquo;Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.&rdquo;
                  <span className="text-white/50 not-italic ml-1">— 2 Corinthians 9:7</span>
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN — Other Activities */}
          <div className="rounded-[32px] p-8 md:p-10 bg-white/3 backdrop-blur-2xl border border-white/8 border-t-white/15 shadow-[0_20px_40px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.1)] relative overflow-hidden group transition-all duration-500 hover:bg-white/5 hover:border-white/20 h-fit">
            {/* Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[400px] h-[200px] bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06)_0%,transparent_70%)] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-linear-to-br from-white/10 to-white/2 flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_4px_12px_rgba(0,0,0,0.2)] ring-1 ring-white/10">
                  <Sparkles className="w-5 h-5 text-white/80" />
                </div>
                <h3 className="text-xl font-medium tracking-[-0.01em] bg-[linear-gradient(180deg,#ffffff_0%,rgba(255,255,255,0.5)_100%)] bg-clip-text text-transparent">
                  Other Activities
                </h3>
              </div>

              <p className="text-[14px] text-[#9ea3aa] font-light leading-relaxed mb-6">
                Beyond mentorship, the Host Family Project organises enriching
                activities that build capacity and foster community.
              </p>

              <div className="space-y-4">
                {activities.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 p-4 rounded-2xl bg-white/3 border border-white/8 hover:bg-white/5 hover:border-white/15 transition-all duration-300"
                  >
                    <div className="w-9 h-9 shrink-0 rounded-xl bg-linear-to-br from-white/8 to-white/2 flex items-center justify-center ring-1 ring-white/10">
                      <item.icon className="w-4 h-4 text-white/70" />
                    </div>
                    <div>
                      <h4 className="text-[14px] font-medium text-[#f4f5f6] mb-1">{item.title}</h4>
                      <p className="text-[13px] text-[#9ea3aa] font-light leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom encouragement */}
              <div className="mt-8 pt-6 border-t border-white/8 text-center">
                <p className="text-[14px] text-[#9ea3aa] font-light leading-relaxed">
                  Interested in participating or volunteering?
                </p>
                <Link
                  href="https://wa.me/2348033272111?text=Hello%2C%20I%27m%20interested%20in%20the%20Host%20Family%20Project.%20I%20would%20like%20to%20know%20more%20about%20participating%20or%20volunteering."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-4 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 text-[13px] text-[#f4f5f6] font-medium tracking-[0.02em] hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                >
                  Get in Touch
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 stroke-current fill-none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

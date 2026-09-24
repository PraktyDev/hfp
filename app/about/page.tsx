import React from 'react'
import Image from 'next/image'

const page = () => {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center overflow-hidden page-bg-gradient-about text-slate-900 dark:text-[#f4f5f6] transition-colors duration-300">
      <main className="relative flex-1 w-full max-w-[900px] px-6 md:px-10 py-20 z-10 mx-auto">
        {/* Orb background */}
        <div
          className="absolute w-[600px] h-[600px] top-[10%] left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none bg-[radial-gradient(circle,rgba(15,23,42,0.03)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(255,255,255,0.03)_0%,transparent_70%)]"
        />

        <div className="text-center md:text-left mt-10">
          <div className="inline-flex px-3 py-1.5 mb-6 rounded-full theme-badge text-[11px] uppercase tracking-[0.05em] font-medium">
            THE HOST FAMILY PROJECT
          </div>
        </div>

        <div className="space-y-16">
          <section className="flex flex-col gap-6">
            <h3 className="text-2xl font-medium tracking-[-0.01em] heading-gradient">Our Story</h3>
            <p className="text-base leading-relaxed text-slate-600 dark:text-[#9ea3aa] font-light">
              The Host Family Project is an initiative of the Women’s Fellowship of the Chapel of the Resurrection, University of Ibadan. 
              It was created to offer students Christian mentorship, family warmth, and supportive relationships that enrich both academic and spiritual growth.
            </p>
          </section>

          <section className="flex flex-col gap-6">
            <h3 className="text-2xl font-medium tracking-[-0.01em] heading-gradient">Inspired by Love and Experience</h3>
            <p className="text-base leading-relaxed text-slate-600 dark:text-[#9ea3aa] font-light">
              The project began as a heartfelt recommendation from two respected elders of the Chapel - 
              <span className="text-slate-900 dark:text-white font-normal"> Professor (Mrs.) Adeyinka Gladys Falusi </span> and 
              <span className="text-slate-900 dark:text-white font-normal"> Professor (Mrs.) Ifeoma Isiugo-Abanihe </span> who fondly recalled the loving homes and support they received during their own student days.
            </p>
            <p className="text-base leading-relaxed text-slate-600 dark:text-[#9ea3aa] font-light">
              Their testimonies stirred a desire to recreate such nurturing experiences for present-day students at the University of Ibadan.
            </p>
          </section>

          <div className="p-8 md:p-12 rounded-[32px] theme-card relative overflow-hidden group">
             {/* Decorative Glow */}
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[400px] h-[200px] bg-[radial-gradient(ellipse_at_top,rgba(15,23,42,0.04)_0%,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06)_0%,transparent_70%)] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <h3 className="text-2xl font-medium tracking-[-0.01em] heading-gradient mb-6 relative z-10">Blessing Lives Since 2011</h3>
            <p className="text-base leading-relaxed text-slate-600 dark:text-[#9ea3aa] font-light relative z-10">
              From its inception, the Host Family Project has facilitated meaningful, supportive, and lasting relationships between students and host families. 
              Many students have found spiritual parents, academic encouragers, and lifelong friends through the program.
            </p>
          </div>

          <section className="flex flex-col gap-6">
            <h3 className="text-2xl font-medium tracking-[-0.01em] heading-gradient">A Pause and a Promise</h3>
            <p className="text-base leading-relaxed text-slate-600 dark:text-[#9ea3aa] font-light">
              In 2020, like many global activities, the Host Family Project was disrupted by the COVID-19 pandemic. 
              Despite the pause, the foundation remained strong.
            </p>
          </section>

          <section className="flex flex-col gap-6">
            <h3 className="text-2xl font-medium tracking-[-0.01em] heading-gradient">A New Beginning</h3>
            <p className="text-base leading-relaxed text-slate-600 dark:text-[#9ea3aa] font-light">
              {/* In 2025, the Chapel resuscitated the Host Family Project with renewed commitment. 
              <span className="text-slate-900 dark:text-white font-normal"> Dr. Aderonke B. Ajav </span> was appointed as the Project Coordinator. */}
In 2025, the host family was restored by the Women’s Fellowship, Chapel of the Resurrection, U. I. And Dr Aderonke Ajav was appointed as the project coordinator with executive members including representatives from each women societies, youth fellowship and a Minister’s wife representing women’s fellowship president 
            </p>
            <ul className="list-none space-y-4 text-slate-600 dark:text-[#9ea3aa] font-light mt-4">
              <li className="flex items-start gap-4">
                <span className="mt-2.5 w-1.5 h-1.5 bg-slate-400 dark:bg-white/30 rounded-full shrink-0" />
                <span>Representatives from each women’s society in the Chapel</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-2.5 w-1.5 h-1.5 bg-slate-400 dark:bg-white/30 rounded-full shrink-0" />
                <span>Representatives from the youth fellowships</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-2.5 w-1.5 h-1.5 bg-slate-400 dark:bg-white/30 rounded-full shrink-0" />
                <span>The wife of Assistant Chaplain II (Secretary)</span>
              </li>
            </ul>
          </section>

          {/* Previous Exco Members */}
          <section className="flex flex-col gap-8">
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-300 dark:via-white/15 to-transparent" />
              <div className="px-5 py-1.5 border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/5 text-[11px] text-slate-600 dark:text-[#9ea3aa] font-medium tracking-[0.05em] uppercase rounded-full">
                Past Leadership
              </div>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-300 dark:via-white/15 to-transparent" />
            </div>

            <h3 className="text-2xl font-medium tracking-[-0.01em] heading-gradient">
              Previous Exco Members
            </h3>
            <p className="text-base leading-relaxed text-slate-600 dark:text-[#9ea3aa] font-light">
              We honour the dedicated individuals who have served on the Executive Committee of the Host Family Project. Their leadership laid the foundation for lasting impact.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              {[
                { name: "Prof. (Mrs.) A. G. Falusi", role: "Project Inspirer", initials: "AF" },
                { name: "Prof. (Mrs.) I. Isiugo-Abanihe", role: "Project Inspirer", initials: "IA" },
              ].map((member, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 p-5 rounded-2xl bg-white/70 dark:bg-white/3 border border-black/8 dark:border-white/8 hover:bg-white/90 dark:hover:bg-white/6 hover:border-black/15 dark:hover:border-white/15 transition-all duration-300 group shadow-sm"
                >
                  {/* Avatar */}
                  <div className="h-11 w-11 shrink-0 bg-slate-100 dark:bg-linear-to-br dark:from-white/10 dark:to-white/2 border border-black/10 dark:border-white/10 text-slate-800 dark:text-white rounded-full flex items-center justify-center text-[13px] font-semibold tracking-wider shadow-sm group-hover:scale-105 transition-all duration-300">
                    {member.initials}
                  </div>
                  {/* Info */}
                  <div className="flex flex-col min-w-0">
                    <span className="text-[14px] font-medium tracking-tight text-slate-900 dark:text-[#f4f5f6] truncate">{member.name}</span>
                    <span className="text-[12px] text-slate-500 dark:text-[#9ea3aa] tracking-[0.02em] mt-0.5">{member.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Pioneer Secretary Speech */}
          <section className="flex flex-col gap-8">
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-300 dark:via-white/15 to-transparent" />
              <div className="px-5 py-1.5 border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/5 text-[11px] text-slate-600 dark:text-[#9ea3aa] font-medium tracking-[0.05em] uppercase rounded-full">
                Fellowship President
              </div>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-300 dark:via-white/15 to-transparent" />
            </div>

            <div className="p-8 md:p-12 rounded-[32px] theme-card relative overflow-hidden group">
              {/* Decorative Glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[400px] h-[200px] bg-[radial-gradient(ellipse_at_top,rgba(15,23,42,0.04)_0%,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06)_0%,transparent_70%)] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Header with photo */}
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-8 relative z-10">
                {/* <div className="w-28 h-28 md:w-32 md:h-32 rounded-2xl overflow-hidden border-2 border-black/10 dark:border-white/10 shadow-md shrink-0">
                  <Image
                    src="/ifeoma.jpeg"
                    alt="Prof. (Mrs.) Ifeoma M. Isiugo-Abanihe"
                    width={128}
                    height={128}
                    className="w-full h-full object-cover"
                  />
                </div> */}
                <div className="text-center md:text-left">
                  {/* <h3 className="text-2xl font-medium tracking-[-0.01em] heading-gradient mb-2">
                    A Word from the Pioneer Secretary
                  </h3> */}
                  {/* <p className="text-[13px] text-slate-600 dark:text-[#9ea3aa] font-medium">
                    Prof. (Mrs.) Ifeoma M. Isiugo-Abanihe
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-[#6b7078] tracking-[0.03em] mt-1">
                    Pioneer Secretary, Host Family Project
                  </p> */}
                </div>
              </div>

              {/* Speech Content */}
              <div className="space-y-5 relative z-10">
                <h4 className="text-xl font-medium text-slate-900 dark:text-white/90 tracking-tight">
                  The Host Family Project &ndash; Guiding Hearts, Shaping Futures, Nurturing Excellence
                </h4>
                <p className="text-xs uppercase tracking-[0.06em] text-slate-500 dark:text-[#9ea3aa] font-medium">
                  Welcome Message from the President, Women&apos;s Fellowship
                </p>

                <p className="text-[15px] leading-[1.8] text-slate-600 dark:text-[#9ea3aa] font-light">
                  The Host Family Project is a mentorship and support initiative of the Women&apos;s Fellowship, Chapel of the Resurrection, University of Ibadan, established to provide undergraduate students with a caring, peaceful, and Christ-centred environment throughout their university journey.
                </p>

                <p className="text-[15px] leading-[1.8] text-slate-600 dark:text-[#9ea3aa] font-light">
                  University life is a season of growth, discovery, and opportunity, but it can also present academic, social, emotional, and spiritual challenges, especially for students living away from home for the first time. The Host Family Project was created to address these needs by fostering meaningful relationships between students and dedicated Christian families, thereby creating a genuine &ldquo;home away from home&rdquo; experience.
                </p>

                <p className="text-[15px] leading-[1.8] text-slate-600 dark:text-[#9ea3aa] font-light">
                  Through the programme, students are thoughtfully paired with carefully selected host parents who serve as mentors, role models, counsellors, and trusted sources of encouragement. These relationships provide guidance, support, and accountability that help students navigate university life successfully while developing academically, spiritually, emotionally, and socially.
                </p>

                <p className="text-[15px] leading-[1.8] text-slate-600 dark:text-[#9ea3aa] font-light">
                  The project is founded on the belief that strong mentorship and a supportive community are essential to the holistic development of young people. By connecting students with mature Christian families, the programme creates opportunities for personal growth, leadership development, character formation, and spiritual nurturing. It also fosters a sense of belonging that enables students to flourish both within and beyond the university environment.
                </p>

                <p className="text-[15px] leading-[1.8] text-slate-600 dark:text-[#9ea3aa] font-light">
                  As an expression of the Women&apos;s Fellowship&apos;s commitment to raising future leaders, the Host Family Project seeks to empower students to become disciplined, academically excellent, spiritually grounded, and socially responsible individuals. We believe that every student deserves access to a supportive network that inspires confidence, encourages excellence, and nurtures a life of purpose and service.
                </p>

                <p className="text-[15px] leading-[1.8] text-slate-600 dark:text-[#9ea3aa] font-light">
                  We are deeply grateful to our host parents whose willingness to share their time, wisdom, prayers, and care makes this vision possible. Their commitment is a valuable investment in the lives of young people and a meaningful contribution to the advancement of God&apos;s Kingdom and society at large.
                </p>

                <p className="text-[15px] leading-[1.8] text-slate-600 dark:text-[#9ea3aa] font-light">
                  To our students, we encourage you to embrace this opportunity wholeheartedly. Build meaningful relationships with your host families, seek guidance when needed, for the bible says <span className="text-slate-800 dark:text-white/80 font-normal italic">&ldquo;where there is no counsel, the people fall, but in the multitude of counselors, there is safety&rdquo; (Proverbs 11:14)</span>. Therefore, pursue excellence in your studies, uphold godly values, and take full advantage of the support available to you. May this programme serve as a source of encouragement, wisdom, friendship, and strength throughout your time at the University of Ibadan.
                </p>

                <p className="text-[15px] leading-[1.8] text-slate-600 dark:text-[#9ea3aa] font-light">
                  Whether you are a prospective student, host family, alumnus, or supporter, we invite you to join us in building a community where every student is valued, supported, and empowered to thrive. Together, let us build a family.
                </p>

                {/* Signature */}
                <div className="flex items-center gap-4 pt-6 mt-6 border-t border-black/8 dark:border-white/8">
                  <div className="h-11 w-11 shrink-0 bg-slate-100 dark:bg-linear-to-br dark:from-white/10 dark:to-white/2 border border-black/10 dark:border-white/10 text-slate-800 dark:text-white rounded-full flex items-center justify-center text-[13px] font-semibold tracking-wider shadow-sm">
                    OO
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[15px] font-medium tracking-tight text-slate-900 dark:text-[#f4f5f6]">
                      Dr. (Mrs.) Olajumoke Oladele
                    </span>
                    <span className="text-[12px] text-slate-500 dark:text-[#9ea3aa] tracking-[0.02em] mt-0.5">
                      President, Women&apos;s Fellowship, Chapel of the Resurrection
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className="pt-16 pb-8 border-t border-black/10 dark:border-white/10 flex justify-center md:inline-flex md:min-w-fit w-full">
            <div className="px-6 py-2.5 border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/5 text-[12px] text-slate-600 dark:text-[#9ea3aa] font-medium tracking-[0.08em] uppercase rounded-full shadow-sm w-full text-center hover:bg-black/[0.06] dark:hover:bg-white/10 transition-colors duration-300">
              Building Godly Relationships For Life
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default page

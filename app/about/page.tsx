import React from 'react'

const page = () => {
  return (
    <div
      className="relative min-h-screen w-full flex flex-col items-center overflow-hidden"
      style={{
        backgroundColor: "#1e1f22",
        backgroundImage:
          "radial-gradient(circle at 100% 0%, #383a40 0%, transparent 40%), linear-gradient(180deg, #1e1f22 0%, #111111 100%)",
        color: "#f4f5f6",
        fontFamily: "'Inter', -apple-system, sans-serif",
        WebkitFontSmoothing: "antialiased",
      }}
    >
      <main className="relative flex-1 w-full max-w-[900px] px-6 md:px-10 py-20 z-10 mx-auto">
        {/* Orb background */}
        <div
          className="absolute w-[600px] h-[600px] top-[10%] left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)",
          }}
        />

        <div className=" text-center md:text-left mt-10">
          <div className="inline-flex px-3 py-1.5 mb-6 rounded-full bg-white/2 border border-white/8 text-[11px] text-[#9ea3aa] uppercase tracking-[0.05em]">
            THE HOST FAMILY PROJECT
          </div>
        </div>

        <div className="space-y-16">
          <section className="flex flex-col gap-6">
            <h3 className="text-2xl font-medium tracking-[-0.01em] bg-[linear-gradient(180deg,#ffffff_0%,rgba(255,255,255,0.5)_100%)] bg-clip-text text-transparent">Our Story</h3>
            <p className="text-base leading-relaxed text-[#9ea3aa] font-light">
              The Host Family Project is an initiative of the Women’s Fellowship of the Chapel of the Resurrection, University of Ibadan. 
              It was created to offer students Christian mentorship, family warmth, and supportive relationships that enrich both academic and spiritual growth.
            </p>
          </section>

          <section className="flex flex-col gap-6">
            <h3 className="text-2xl font-medium tracking-[-0.01em] bg-[linear-gradient(180deg,#ffffff_0%,rgba(255,255,255,0.5)_100%)] bg-clip-text text-transparent">Inspired by Love and Experience</h3>
            <p className="text-base leading-relaxed text-[#9ea3aa] font-light">
              The project began as a heartfelt recommendation from two respected elders of the Chapel - 
              <span className="text-white font-normal"> Professor (Mrs.) Adeyinka Gladys Falusi </span> and 
              <span className="text-white font-normal"> Professor (Mrs.) Ifeoma Isiugo-Abanihe </span> who fondly recalled the loving homes and support they received during their own student days.
            </p>
            <p className="text-base leading-relaxed text-[#9ea3aa] font-light">
              Their testimonies stirred a desire to recreate such nurturing experiences for present-day students at the University of Ibadan.
            </p>
          </section>

          <div className="p-8 md:p-12 rounded-[32px] bg-white/3 backdrop-blur-2xl border border-white/8 border-t-white/15 shadow-[0_20px_40px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.1)] relative overflow-hidden transition-all duration-500 hover:bg-white/5 hover:border-white/20 group">
             {/* Decorative Glow */}
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[400px] h-[200px] bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06)_0%,transparent_70%)] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <h3 className="text-2xl font-medium tracking-[-0.01em] bg-[linear-gradient(180deg,#ffffff_0%,rgba(255,255,255,0.5)_100%)] bg-clip-text text-transparent mb-6 relative z-10">Blessing Lives Since 2011</h3>
            <p className="text-base leading-relaxed text-[#9ea3aa] font-light relative z-10">
              From its inception, the Host Family Project has facilitated meaningful, supportive, and lasting relationships between students and host families. 
              Many students have found spiritual parents, academic encouragers, and lifelong friends through the program.
            </p>
          </div>

          <section className="flex flex-col gap-6">
            <h3 className="text-2xl font-medium tracking-[-0.01em] bg-[linear-gradient(180deg,#ffffff_0%,rgba(255,255,255,0.5)_100%)] bg-clip-text text-transparent">A Pause and a Promise</h3>
            <p className="text-base leading-relaxed text-[#9ea3aa] font-light">
              In 2020, like many global activities, the Host Family Project was disrupted by the COVID-19 pandemic. 
              Despite the pause, the foundation remained strong.
            </p>
          </section>

          <section className="flex flex-col gap-6">
            <h3 className="text-2xl font-medium tracking-[-0.01em] bg-[linear-gradient(180deg,#ffffff_0%,rgba(255,255,255,0.5)_100%)] bg-clip-text text-transparent">A New Beginning</h3>
            <p className="text-base leading-relaxed text-[#9ea3aa] font-light">
              In 2025, the Chapel resuscitated the Host Family Project with renewed commitment. 
              <span className="text-white font-normal"> Dr. Aderonke B. Ajav </span> was appointed as the Project Coordinator.
            </p>
            <ul className="list-none space-y-4 text-[#9ea3aa] font-light mt-4">
              <li className="flex items-start gap-4">
                <span className="mt-2.5 w-1.5 h-1.5 bg-white/30 rounded-full shrink-0" />
                <span>Representatives from each women’s society in the Chapel</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-2.5 w-1.5 h-1.5 bg-white/30 rounded-full shrink-0" />
                <span>Representatives from the youth fellowships</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-2.5 w-1.5 h-1.5 bg-white/30 rounded-full shrink-0" />
                <span>The wife of Assistant Chaplain II (Secretary)</span>
              </li>
            </ul>
          </section>

          <div className="pt-16 pb-8 border-t border-white/10 flex justify-center md:inline-flex md:min-w-fit w-full">
            <div className="px-6 py-2.5 border border-white/10 bg-white/5 text-[12px] text-[#9ea3aa] font-medium tracking-[0.08em] uppercase rounded-full shadow-[inset_0_1px_2px_rgba(255,255,255,0.1)] w-full text-center hover:bg-white/10 transition-colors duration-300">
              Building Godly Relationships For Life
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default page
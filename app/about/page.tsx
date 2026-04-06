import React from 'react'
import Image from 'next/image'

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

          {/* Previous Exco Members */}
          <section className="flex flex-col gap-8">
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.15)_50%,transparent_100%)]" />
              <div className="px-5 py-1.5 border border-white/10 bg-white/5 text-[11px] text-[#9ea3aa] font-medium tracking-[0.05em] uppercase rounded-full shadow-[inset_0_1px_2px_rgba(0,0,0,0.2)]">
                Past Leadership
              </div>
              <div className="h-px flex-1 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.15)_50%,transparent_100%)]" />
            </div>

            <h3 className="text-2xl font-medium tracking-[-0.01em] bg-[linear-gradient(180deg,#ffffff_0%,rgba(255,255,255,0.5)_100%)] bg-clip-text text-transparent">
              Previous Exco Members
            </h3>
            <p className="text-base leading-relaxed text-[#9ea3aa] font-light">
              We honour the dedicated individuals who have served on the Executive Committee of the Host Family Project. Their leadership laid the foundation for lasting impact.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              {[
                { name: "Prof. (Mrs.) A. G. Falusi", role: "Project Inspirer", initials: "AF" },
                { name: "Prof. (Mrs.) I. Isiugo-Abanihe", role: "Project Inspirer", initials: "IA" },
                // { name: "Mrs. A. Oladipo", role: "Former Coordinator", year: "2011 – 2015", initials: "AO" },
                // { name: "Mrs. B. Adeyemo", role: "Former Secretary", year: "2011 – 2015", initials: "BA" },
                // { name: "Mrs. F. Akinwale", role: "Former Coordinator", year: "2015 – 2020", initials: "FA" },
                // { name: "Mrs. C. Ogunleye", role: "Former Secretary", year: "2015 – 2020", initials: "CO" },
              ].map((member, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 p-5 rounded-2xl bg-white/3 border border-white/8 hover:bg-white/6 hover:border-white/15 transition-all duration-400 group"
                >
                  {/* Avatar */}
                  <div className="h-11 w-11 shrink-0 bg-linear-to-br from-white/10 to-white/2 border border-white/10 text-white rounded-full flex items-center justify-center text-[13px] font-semibold tracking-wider shadow-[0_4px_12px_rgba(0,0,0,0.2),inset_0_1px_1px_rgba(255,255,255,0.15)] group-hover:from-white/15 group-hover:to-white/5 transition-all duration-400">
                    {member.initials}
                  </div>
                  {/* Info */}
                  <div className="flex flex-col min-w-0">
                    <span className="text-[14px] font-medium tracking-tight text-[#f4f5f6] truncate">{member.name}</span>
                    <span className="text-[12px] text-[#9ea3aa] tracking-[0.02em] mt-0.5">{member.role}</span>
                    {/* <span className="text-[11px] text-[#6b7078] tracking-[0.03em] mt-0.5">{member?.year}</span> */}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Pioneer Secretary Speech */}
          <section className="flex flex-col gap-8">
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.15)_50%,transparent_100%)]" />
              <div className="px-5 py-1.5 border border-white/10 bg-white/5 text-[11px] text-[#9ea3aa] font-medium tracking-[0.05em] uppercase rounded-full shadow-[inset_0_1px_2px_rgba(0,0,0,0.2)]">
                Pioneer Secretary
              </div>
              <div className="h-px flex-1 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.15)_50%,transparent_100%)]" />
            </div>

            <div className="p-8 md:p-12 rounded-[32px] bg-white/3 backdrop-blur-2xl border border-white/8 border-t-white/15 shadow-[0_20px_40px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.1)] relative overflow-hidden group">
              {/* Decorative Glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[400px] h-[200px] bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06)_0%,transparent_70%)] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Header with photo */}
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-8 relative z-10">
                <div className="w-28 h-28 md:w-32 md:h-32 rounded-2xl overflow-hidden border-2 border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.4)] shrink-0">
                  <Image
                    src="/ifeoma.jpeg"
                    alt="Prof. (Mrs.) Ifeoma M. Isiugo-Abanihe"
                    width={128}
                    height={128}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-center md:text-left">
                  <h3 className="text-2xl font-medium tracking-[-0.01em] bg-[linear-gradient(180deg,#ffffff_0%,rgba(255,255,255,0.5)_100%)] bg-clip-text text-transparent mb-2">
                    A Word from the Pioneer Secretary
                  </h3>
                  <p className="text-[13px] text-[#9ea3aa] font-light">
                    Prof. (Mrs.) Ifeoma M. Isiugo-Abanihe
                  </p>
                  <p className="text-[11px] text-[#6b7078] tracking-[0.03em] mt-1">
                    Pioneer Secretary, Host Family Project
                  </p>
                </div>
              </div>

              {/* Speech Content */}
              <div className="space-y-5 relative z-10">
                <h4 className="text-lg font-medium text-white/90 tracking-tight uppercase">
                  Congratulations to the Organizers of the Host Family Project!
                </h4>

                <p className="text-[15px] leading-[1.8] text-[#9ea3aa] font-light">
                  I wish to congratulate the Women&apos;s Fellowship of the Chapel of the Resurrection for resuscitating the Host Family Project (HFP) which was inaugurated about 20 years ago. The HFP was indeed a visionary project which was meant to provide a network of needed social and spiritual support, etc., for young undergraduate girls who have left the comfort of their homes to pursue tertiary education often in distant places. It was a pity that this programme which started well and was widely patronized by parents and students had to stop at a time.
                </p>

                <p className="text-[15px] leading-[1.8] text-[#9ea3aa] font-light">
                  As one of the past organizers of the HFP, I recall that one of the project had a lot of social and spiritual benefits for both the host parents and the students. For the parents, the programme easily provides an opportunity for them to demonstrate their Christian values to strangers who would have been otherwise difficult for them to reach. Hence, the biblical injunction of <span className="text-white/80 font-normal italic">Mathew 5:16 &ndash; &ldquo;Let your light shine before men&hellip;&rdquo;</span> is easily encouraged and demonstrated through the Host Family Project.
                </p>

                <p className="text-[15px] leading-[1.8] text-[#9ea3aa] font-light">
                  I say Bravo to the Chapel for this great thing it has done in bringing back the Host Family Project, and for appointing a capable and very enthusiastic coordinator who is a child of God! As the new 2025/2026 Session begins, we look forward to a new vibrant and more impactful HFP which will reach out widely to the student population and contribute greatly to their achievement and all-round development, especially of new incoming students who will be attending the Chapel of the Resurrection.
                </p>

                {/* Congratulations list */}
                <div className="mt-6 p-6 rounded-2xl bg-white/3 border border-white/8">
                  <p className="text-[14px] text-[#9ea3aa] font-light mb-4">
                    Congratulations in advance of the new session to:
                  </p>
                  <ul className="list-none space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="mt-2 w-1.5 h-1.5 bg-white/30 rounded-full shrink-0" />
                      <span className="text-[14px] text-[#c8cad0] font-light">
                        <span className="text-white font-normal">Dr. (Mrs.) Olajumoke Oladele</span> &ndash; President, Women&apos;s Fellowship of the Chapel
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-2 w-1.5 h-1.5 bg-white/30 rounded-full shrink-0" />
                      <span className="text-[14px] text-[#c8cad0] font-light">
                        <span className="text-white font-normal">Dr. (Mrs.) Aderonke Ajav</span> &ndash; Coordinator, Host Family Project of the Chapel
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Signature */}
                <div className="flex items-center gap-4 pt-4 mt-4 border-t border-white/8">
                  <div className="h-10 w-10 shrink-0 bg-linear-to-br from-white/10 to-white/2 border border-white/10 text-white rounded-full flex items-center justify-center text-[12px] font-semibold tracking-wider shadow-[0_4px_12px_rgba(0,0,0,0.2),inset_0_1px_1px_rgba(255,255,255,0.15)]">
                    IA
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[14px] font-medium tracking-tight text-[#f4f5f6]">Prof. (Mrs.) Ifeoma M. Isiugo-Abanihe</span>
                    <span className="text-[12px] text-[#9ea3aa] tracking-[0.02em] mt-0.5">Pioneer Secretary of the Host Family Project</span>
                  </div>
                </div>
              </div>
            </div>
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
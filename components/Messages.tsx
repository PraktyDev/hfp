interface Message {
  id: number;
  name: string;
  title: string;
  message: string;
  year: string;
}

const coordinatorMessages: Message[] = [
  {
    id: 1,
    name: "Prof. (Mrs.) Adeyinka Gladys Falusi",
    title: "Elder & Project Inspirer",
    message:
      "The love we received as students should be passed on. Let us open our homes and hearts to nurture the next generation of leaders.",
    year: "2011",
  },
  {
    id: 2,
    name: "Dr. Aderonke B. Ajav",
    title: "Current Coordinator",
    message:
      "This revival is not just about matching students with families but about rebuilding the body of Christ one relationship at a time.",
    year: "2025",
  },
];

const Messages = () => {
  return (
    <div className="relative min-h-screen w-full py-5 flex flex-col items-center overflow-hidden page-bg-gradient-center text-slate-900 dark:text-[#f4f5f6] transition-colors duration-300">
      {/* Main content */}
      <main className="relative flex-1 flex flex-col items-center justify-center w-full max-w-[900px] px-10 py-10 text-center z-10">
        {/* Orb background */}
        <div
          className="absolute w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none bg-[radial-gradient(circle,rgba(15,23,42,0.03)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(255,255,255,0.03)_0%,transparent_70%)]"
        />

        <h1 className="text-4xl md:text-5xl font-light tracking-[-0.04em] mb-4 heading-gradient">
          Wisdom From Past Coordinators
        </h1>
        <p className="text-slate-600 dark:text-[#9ea3aa] text-sm md:text-lg font-light max-w-xl">
          We honour the leaders who have served this initiative. Their insights
          continue to guide the Project.
        </p>
        <div className="flex flex-col gap-3 w-full md:max-w-4xl mx-auto my-4">
          {coordinatorMessages.map((msg) => (
            <div key={msg.id} className="flex flex-col p-4 group relative">
              {/* Decorative Glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[400px] h-[200px] bg-[radial-gradient(ellipse_at_top,rgba(15,23,42,0.04)_0%,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06)_0%,transparent_70%)] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="flex items-center gap-4 mb-10 w-full relative z-10">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-300 dark:via-white/15 to-transparent"></div>
                <div className="px-5 py-1.5 border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/5 text-[11px] text-slate-600 dark:text-[#9ea3aa] font-medium tracking-[0.05em] uppercase rounded-full">
                  {msg.year}
                </div>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-300 dark:via-white/15 to-transparent"></div>
              </div>

              <div className="relative z-10 mb-7 px-2 md:px-8">
                <span className="absolute -top-8 -left-2 md:-left-6 text-6xl md:text-7xl font-serif text-slate-300 dark:text-white/5 select-none pointer-events-none">“</span>
                <div className="text-lg md:text-xl font-light italic leading-relaxed md:leading-tight text-center text-slate-700 dark:text-[#9ea3aa] relative z-10">
                  {msg.message}
                </div>
                <span className="absolute -bottom-10 md:-bottom-16 right-0 md:-right-2 text-6xl md:text-7xl font-serif text-slate-300 dark:text-white/5 select-none pointer-events-none">”</span>
              </div>

              <div className="flex items-center justify-center gap-4 relative z-10">
                <div className="h-12 w-12 shrink-0 bg-slate-100 dark:bg-linear-to-br dark:from-white/10 dark:to-white/2 border border-black/10 dark:border-white/10 text-slate-800 dark:text-white rounded-full flex items-center justify-center text-[14px] font-semibold tracking-wider shadow-sm group-hover:scale-105 transition-all duration-300">
                  {msg.name.includes("Adeyinka") ? "AF" : "AA"}
                </div>
                <div className="flex flex-col text-left">
                  <div className="text-[15px] font-medium tracking-tight text-slate-900 dark:text-[#f4f5f6]">{msg.name}</div>
                  <div className="text-[12px] text-slate-500 dark:text-[#9ea3aa] uppercase tracking-[0.04em] mt-0.5">{msg.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Messages;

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
    <div
      className="relative min-h-screen w-full py-5 flex flex-col items-center overflow-hidden"
      style={{
        backgroundColor: "#1e1f22",
        backgroundImage:
          "radial-gradient(circle at 50% 0%, #383a40 0%, transparent 60%), linear-gradient(180deg, #1e1f22 0%, #111111 100%)",
        color: "#f4f5f6",
        fontFamily: "'Inter', -apple-system, sans-serif",
        WebkitFontSmoothing: "antialiased",
      }}
    >
      {/* Main content */}
      <main className="relative flex-1 flex flex-col items-center justify-center w-full max-w-[900px] px-10 py-10 text-center z-10">
        {/* Orb background */}
        <div
          className="absolute w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)",
          }}
        />

        <h1
          className="text-4xl md:text-5xl font-light tracking-[-0.04em] mb-4"
          style={{
            background:
              "linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.6) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Wisdom From Past Coordinators
        </h1>
        <p className="text-[#9ea3aa] text-sm md:text-lg font-light max-w-xl">
          We honour the leaders who have served this initiative. Their insights
          continue to guide the Project.
        </p>
        <div className="flex flex-col gap-3 w-full md:max-w-4xl mx-auto my-4">
          {coordinatorMessages.map((msg) => (
            // <div key={msg.id} className="flex flex-col p-8 md:p-12 rounded-[32px] bg-white/3 backdrop-blur-2xl border border-white/8 border-t-white/15 shadow-[0_20px_40px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.1)] relative overflow-hidden transition-all duration-500 hover:bg-white/5 hover:border-white/20 hover:-translate-y-2 hover:shadow-[0_40px_80px_rgba(0,0,0,0.4)] group">
            <div key={msg.id} className="flex flex-col p-4 group relative">
              {/* Decorative Glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[400px] h-[200px] bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06)_0%,transparent_70%)] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="flex items-center gap-4 mb-10 w-full relative z-10">
                <div className="h-px flex-1 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.15)_50%,transparent_100%)]"></div>
                <div className="px-5 py-1.5 border border-white/10 bg-white/5 text-[11px] text-[#9ea3aa] font-medium tracking-[0.05em] uppercase rounded-full shadow-[inset_0_1px_2px_rgba(0,0,0,0.2)]">
                  {msg.year}
                </div>
                <div className="h-px flex-1 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.15)_50%,transparent_100%)]"></div>
              </div>

              <div className="relative z-10 mb-7 px-2 md:px-8">
                <span className="absolute -top-8 -left-2 md:-left-6 text-6xl md:text-7xl font-serif text-white/5 select-none pointer-events-none">“</span>
                <div className="text-lg md:text-xl font-light italic leading-relaxed md:leading-tight text-center text-[#9ea3aa] relative z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
                  {msg.message}
                </div>
                <span className="absolute -bottom-10 md:-bottom-16 right-0 md:-right-2 text-6xl md:text-7xl font-serif text-white/5 select-none pointer-events-none">”</span>
              </div>

              <div className="flex items-center justify-center gap-4 relative z-10">
                <div className="h-12 w-12 shrink-0 bg-linear-to-br from-white/10 to-white/2 border border-white/10 text-white rounded-full flex items-center justify-center text-[14px] font-semibold tracking-wider shadow-[0_4px_12px_rgba(0,0,0,0.2),inset_0_1px_1px_rgba(255,255,255,0.2)]">
                  {msg.name.includes("Adeyinka") ? "AF" : "AA"}
                </div>
                <div className="flex flex-col text-left">
                  <div className="text-[15px] font-medium tracking-tight text-[#f4f5f6]">{msg.name}</div>
                  <div className="text-[12px] text-[#9ea3aa] uppercase tracking-[0.04em] mt-0.5">{msg.title}</div>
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

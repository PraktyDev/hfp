export default function Register() {
  return (
    <section id="register" style={{ background: "var(--navy)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "5rem 2rem" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <div style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "0.75rem" }}>
            Join Us
          </div>
          <h2 className="font-display" style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", fontWeight: 600, color: "white", marginBottom: "1rem" }}>
            Register for the<br />Host Family Project
          </h2>
          <div className="gold-divider-center" />
          <p style={{ maxWidth: "520px", margin: "1.5rem auto 0", color: "rgba(255,255,255,0.75)", lineHeight: 1.8, fontSize: "0.95rem" }}>
            Both forms were designed with legal guidance to ensure clarity, safety, and proper documentation for all participants.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "2rem",
        }} className="grid-responsive">
          {/* Student card */}
          <div style={{
            background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.15)",
            padding: "2.5rem", textAlign: "center",
          }}>
            <div style={{
              width: "64px", height: "64px", borderRadius: "50%",
              background: "var(--gold)", display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 1.5rem", fontSize: "1.8rem",
            }}>
              📚
            </div>
            <h3 className="font-display" style={{ fontSize: "1.9rem", fontWeight: 600, color: "white", marginBottom: "1rem" }}>
              I'm a Student
            </h3>
            <p style={{ color: "rgba(255,255,255,0.75)", lineHeight: 1.7, marginBottom: "2rem", fontSize: "0.9rem" }}>
              Are you a student at the University of Ibadan seeking Christian guidance,
              family warmth, and a mentor to support your academic and spiritual journey?
            </p>
            <div style={{ marginBottom: "2rem", display: "flex", flexDirection: "column", gap: "0.6rem", textAlign: "left" }}>
              {["Spiritual and emotional support", "Academic encouragement", "A family connection", "Mentorship for life"].map((b, i) => (
                <div key={i} style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                  <span style={{ color: "var(--gold)" }}>✦</span>
                  <span style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.85rem" }}>{b}</span>
                </div>
              ))}
            </div>
            <a
              href="#"
              className="btn-gold"
              style={{ display: "block" }}
              onClick={(e) => { e.preventDefault(); alert("Please insert your Student Google Form link here."); }}
            >
              Student Registration Form
            </a>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.75rem", marginTop: "0.75rem" }}>
              Secure Google Form · Legal guidance applied
            </p>
          </div>

          {/* Host parent card */}
          <div style={{
            background: "white", padding: "2.5rem", textAlign: "center",
          }}>
            <div style={{
              width: "64px", height: "64px", borderRadius: "50%",
              background: "var(--navy)", display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 1.5rem", fontSize: "1.8rem",
            }}>
              🏠
            </div>
            <h3 className="font-display" style={{ fontSize: "1.9rem", fontWeight: 600, color: "var(--navy)", marginBottom: "1rem" }}>
              I'm a Host Parent
            </h3>
            <p style={{ color: "#555", lineHeight: 1.7, marginBottom: "2rem", fontSize: "0.9rem" }}>
              Do you desire to mentor and support a university student?
              No financial commitment required — your time, wisdom, and Christian love are the greatest gifts you can offer.
            </p>
            <div style={{ marginBottom: "2rem", display: "flex", flexDirection: "column", gap: "0.6rem", textAlign: "left" }}>
              {["No financial obligation", "Share your faith and wisdom", "Flexible schedule", "Lasting impact on a life"].map((b, i) => (
                <div key={i} style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                  <span style={{ color: "var(--navy)" }}>✦</span>
                  <span style={{ color: "#444", fontSize: "0.85rem" }}>{b}</span>
                </div>
              ))}
            </div>
            <a
              href="#"
              className="btn-primary"
              style={{ display: "block" }}
              onClick={(e) => { e.preventDefault(); alert("Please insert your Host Parent Google Form link here."); }}
            >
              Host Parent Registration Form
            </a>
            <p style={{ color: "#999", fontSize: "0.75rem", marginTop: "0.75rem" }}>
              Secure Google Form · Legal guidance applied
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .grid-responsive { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

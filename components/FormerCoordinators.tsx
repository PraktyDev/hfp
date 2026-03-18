"use client";
import { useState } from "react";

const messages = [
  {
    name: "Inaugural Coordinator",
    year: "2011",
    message: "This project was our answer to a generation that needed more than academic knowledge. We wanted them to experience the warmth of Christian family — and they did. I am grateful to have helped lay this foundation.",
    initial: "I",
  },
];

export default function FormerCoordinators() {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", years: "", message: "", photo: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => { setShowForm(false); setSubmitted(false); setForm({ name: "", years: "", message: "", photo: "" }); }, 4000);
  };

  return (
    <section id="coordinators" style={{ background: "var(--cream-dark)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "5rem 2rem" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <div style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "0.75rem" }}>
            Legacy & Wisdom
          </div>
          <h2 className="font-display" style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", fontWeight: 600, color: "var(--navy)", marginBottom: "1rem" }}>
            Messages From<br />Former Coordinators
          </h2>
          <div className="gold-divider-center" />
          <p style={{ maxWidth: "560px", margin: "1.5rem auto 0", color: "#555", lineHeight: 1.8, fontSize: "0.95rem" }}>
            We honour the dedicated leaders who have served this initiative. Their reflections and wisdom continue to guide the project today.
          </p>
        </div>

        {/* Message wall */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", marginBottom: "3rem" }}>
          {messages.map((m, i) => (
            <div key={i} style={{
              background: "white", padding: "2rem 2.5rem",
              boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
              display: "flex", gap: "2rem", alignItems: "flex-start",
              borderTop: "3px solid var(--navy)",
            }} className="msg-flex">
              <div style={{
                width: "56px", height: "56px", borderRadius: "50%",
                background: "var(--navy)", color: "var(--gold)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "'Cormorant Garamond', serif", fontSize: "1.6rem", fontWeight: 700,
                flexShrink: 0,
              }}>
                {m.initial}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.75rem", flexWrap: "wrap", gap: "0.5rem" }}>
                  <div>
                    <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9rem" }}>{m.name}</div>
                    <div style={{ color: "var(--gold)", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                      Coordinator · {m.year}
                    </div>
                  </div>
                  <span style={{
                    fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.1em",
                    textTransform: "uppercase", background: "var(--cream-dark)",
                    padding: "0.3rem 0.75rem", color: "#888",
                  }}>
                    Message Wall
                  </span>
                </div>
                <p style={{ color: "#444", lineHeight: 1.8, fontSize: "0.92rem", fontStyle: "italic" }}>
                  "{m.message}"
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Invitation to former coordinators */}
        <div style={{
          background: "var(--navy)", padding: "3rem",
          display: "grid", gridTemplateColumns: "1fr 1fr",
          gap: "3rem", alignItems: "center",
        }} className="grid-responsive">
          <div>
            <h3 className="font-display" style={{ fontSize: "2rem", fontWeight: 600, color: "white", marginBottom: "1rem" }}>
              Share Your<br />Reflections
            </h3>
            <div className="gold-divider" />
            <p style={{ color: "rgba(255,255,255,0.8)", lineHeight: 1.8, fontSize: "0.92rem", marginBottom: "1.5rem" }}>
              If you have previously served as a Coordinator of the Host Family Project, we warmly invite you to share:
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {[
                "Your reflections on the project",
                "Lessons learned during your time of service",
                "Advice for new coordinators and committees",
                "Words of encouragement to host families and students",
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", gap: "0.6rem", alignItems: "flex-start" }}>
                  <span style={{ color: "var(--gold)" }}>✦</span>
                  <span style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.88rem" }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            {!showForm && !submitted && (
              <div style={{ textAlign: "center" }}>
                <div style={{
                  fontSize: "4rem", marginBottom: "1rem",
                  fontFamily: "'Cormorant Garamond', serif",
                  color: "rgba(212,164,55,0.3)",
                }}>✦</div>
                <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: "1.5rem", fontSize: "0.9rem", lineHeight: 1.7 }}>
                  Your message will be reviewed and added to our Message Wall, preserving your contribution to this ministry for future generations.
                </p>
                <button className="btn-gold" onClick={() => setShowForm(true)}>
                  Submit a Message
                </button>
              </div>
            )}

            {showForm && !submitted && (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div>
                  <label className="form-label" style={{ color: "rgba(255,255,255,0.7)" }}>Full Name</label>
                  <input className="form-input" type="text" placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div>
                  <label className="form-label" style={{ color: "rgba(255,255,255,0.7)" }}>Year(s) as Coordinator</label>
                  <input className="form-input" type="text" placeholder="e.g. 2013–2015" value={form.years} onChange={e => setForm({ ...form, years: e.target.value })} required />
                </div>
                <div>
                  <label className="form-label" style={{ color: "rgba(255,255,255,0.7)" }}>Your Message</label>
                  <textarea className="form-input" rows={4} placeholder="Share your reflections, lessons, and encouragement..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required style={{ resize: "vertical" }} />
                </div>
                <div style={{ display: "flex", gap: "1rem" }}>
                  <button className="btn-gold" type="submit" style={{ flex: 1 }}>Submit Message</button>
                  <button type="button" className="btn-secondary" onClick={() => setShowForm(false)} style={{ flex: 1 }}>Cancel</button>
                </div>
              </form>
            )}

            {submitted && (
              <div style={{
                background: "rgba(106,127,79,0.3)", border: "1px solid rgba(106,127,79,0.6)",
                padding: "1.5rem", textAlign: "center",
              }}>
                <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>✅</div>
                <p style={{ color: "white", fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem" }}>
                  Thank you for sharing your wisdom. Your message will be added to the wall shortly.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .grid-responsive { grid-template-columns: 1fr !important; }
          .msg-flex { flex-direction: column !important; }
        }
      `}</style>
    </section>
  );
}

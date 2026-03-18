"use client";
import { useState } from "react";

const testimonies = [
  {
    name: "A Former Student",
    year: "2013–2015",
    role: "Mentee",
    text: "My host family became my spiritual anchor during some of the most challenging years of my education. Their door was always open, and their prayers always covered me. I graduated not just with a degree, but with a second family.",
    initial: "F",
  },
  {
    name: "A Host Parent",
    year: "2014–2018",
    role: "Host Family",
    text: "We were initially hesitant — we thought it would be overwhelming. But what we received far outweighed what we gave. Watching our mentee grow in faith and character has been one of the greatest joys of our lives.",
    initial: "H",
  },
  {
    name: "A University Graduate",
    year: "2015–2017",
    role: "Former Mentee",
    text: "Even years after graduation, my host parents remain part of my life. They attended my wedding and prayed at the naming ceremony of my first child. This project changed my life in ways I cannot fully express.",
    initial: "G",
  },
];

export default function Testimonies() {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", role: "", year: "", message: "", permission: false });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => { setShowForm(false); setSubmitted(false); }, 3000);
  };

  return (
    <section id="testimonies" style={{ background: "var(--cream)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "5rem 2rem" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <div style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "0.75rem" }}>
            Stories of Impact
          </div>
          <h2 className="font-display" style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", fontWeight: 600, color: "var(--navy)", marginBottom: "1rem" }}>
            Testimonies & Gallery
          </h2>
          <div className="gold-divider-center" />
          <p style={{ maxWidth: "520px", margin: "1.5rem auto 0", color: "#555", lineHeight: 1.8, fontSize: "0.95rem" }}>
            Real stories from students, families, and alumni whose lives have been touched by this ministry.
          </p>
        </div>

        {/* Testimony cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.5rem",
          marginBottom: "3rem",
        }}>
          {testimonies.map((t, i) => (
            <div key={i} className="testimony-card" style={{ padding: "2rem" }}>
              <div style={{
                fontSize: "3rem", color: "rgba(212,164,55,0.3)",
                fontFamily: "'Cormorant Garamond', serif", fontWeight: 700,
                lineHeight: 1, marginBottom: "1rem",
              }}>
                "
              </div>
              <p style={{ color: "#444", lineHeight: 1.8, fontSize: "0.9rem", marginBottom: "1.5rem", fontStyle: "italic" }}>
                {t.text}
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", borderTop: "1px solid #EEE", paddingTop: "1rem" }}>
                <div style={{
                  width: "40px", height: "40px", borderRadius: "50%",
                  background: "var(--navy)", color: "white",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem", fontWeight: 700,
                }}>
                  {t.initial}
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.85rem" }}>{t.name}</div>
                  <div style={{ color: "var(--gold)", fontSize: "0.75rem" }}>{t.role} · {t.year}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Gallery placeholder */}
        <div style={{
          background: "var(--cream-dark)", padding: "2.5rem",
          textAlign: "center", marginBottom: "3rem", border: "2px dashed #D1C9BC",
        }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>🖼️</div>
          <p style={{ color: "#888", fontSize: "0.9rem", fontStyle: "italic" }}>
            Photo gallery coming soon. Host families, students, and events will be featured here.
          </p>
          <p style={{ color: "#aaa", fontSize: "0.8rem", marginTop: "0.5rem" }}>
            To contribute photos, please contact the Coordinator.
          </p>
        </div>

        {/* CTA to share testimony */}
        <div style={{ textAlign: "center" }}>
          <p style={{ color: "#555", marginBottom: "1.5rem", fontSize: "0.95rem" }}>
            Has the Host Family Project touched your life? Your story can inspire others.
          </p>
          <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
            {showForm ? "Close Form" : "Share Your Testimony"}
          </button>
        </div>

        {/* Testimony form */}
        {showForm && !submitted && (
          <form onSubmit={handleSubmit} style={{
            background: "white", padding: "2.5rem",
            marginTop: "2rem", boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          }}>
            <h3 className="font-display" style={{ fontSize: "1.8rem", color: "var(--navy)", marginBottom: "1.5rem" }}>
              Share Your Story
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem", marginBottom: "1rem" }} className="grid-form-3">
              <div>
                <label className="form-label">Full Name</label>
                <input className="form-input" type="text" placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div>
                <label className="form-label">Role</label>
                <select className="form-input" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} required>
                  <option value="">Select role</option>
                  <option>Host Parent</option>
                  <option>Student / Mentee</option>
                  <option>Former Student / Alumni</option>
                  <option>Committee Member</option>
                  <option>Former Coordinator</option>
                </select>
              </div>
              <div>
                <label className="form-label">Year(s) of Participation</label>
                <input className="form-input" type="text" placeholder="e.g. 2013–2015" value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} />
              </div>
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <label className="form-label">Your Testimony</label>
              <textarea className="form-input" rows={5} placeholder="Share your experience..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required style={{ resize: "vertical" }} />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.5rem" }}>
              <input type="checkbox" id="permission" checked={form.permission} onChange={e => setForm({ ...form, permission: e.target.checked })} required />
              <label htmlFor="permission" style={{ fontSize: "0.85rem", color: "#555" }}>
                I give permission for this testimony to be published on the website.
              </label>
            </div>
            <button className="btn-primary" type="submit">Submit Testimony</button>
          </form>
        )}

        {submitted && (
          <div style={{
            background: "var(--sage)", color: "white", padding: "1.5rem 2rem",
            marginTop: "2rem", textAlign: "center",
          }}>
            <strong>Thank you!</strong> Your testimony has been received and will be reviewed shortly.
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .grid-form-3 { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

"use client";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" style={{ background: "var(--cream)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "5rem 2rem" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <div style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "0.75rem" }}>
            Get in Touch
          </div>
          <h2 className="font-display" style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", fontWeight: 600, color: "var(--navy)", marginBottom: "1rem" }}>
            Contact Us
          </h2>
          <div className="gold-divider-center" />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: "4rem", alignItems: "start" }} className="grid-responsive">
          {/* Info column */}
          <div>
            <h3 className="font-display" style={{ fontSize: "1.8rem", color: "var(--navy)", marginBottom: "1.5rem", fontWeight: 600 }}>
              We'd Love to<br />Hear From You
            </h3>
            <div className="gold-divider" />
            <p style={{ color: "#555", lineHeight: 1.8, fontSize: "0.92rem", marginBottom: "2rem", marginTop: "1rem" }}>
              For enquiries, partnership, or support regarding the Host Family Project,
              please reach out through any of the channels below or use the contact form.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {[
                {
                  icon: "🏛️",
                  label: "Address",
                  value: "Women's Fellowship, Chapel of the Resurrection\nUniversity of Ibadan, Ibadan, Nigeria",
                },
                {
                  icon: "📧",
                  label: "Email",
                  value: "[Insert email address]",
                },
                {
                  icon: "📞",
                  label: "Phone / WhatsApp",
                  value: "[Insert phone number]",
                },
                {
                  icon: "👤",
                  label: "Project Coordinator",
                  value: "Dr. Aderonke B. Ajav\n(Available via the Chapel Office)",
                },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                  <div style={{
                    width: "40px", height: "40px", background: "var(--cream-dark)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "1.1rem", flexShrink: 0,
                  }}>
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--navy)", marginBottom: "0.2rem" }}>
                      {item.label}
                    </div>
                    <div style={{ color: "#555", fontSize: "0.88rem", lineHeight: 1.6, whiteSpace: "pre-line" }}>
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact form */}
          <div style={{ background: "white", padding: "2.5rem", boxShadow: "0 4px 24px rgba(0,0,0,0.07)" }}>
            {submitted ? (
              <div style={{ textAlign: "center", padding: "3rem 0" }}>
                <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🕊️</div>
                <h3 className="font-display" style={{ fontSize: "1.8rem", color: "var(--navy)", marginBottom: "0.75rem" }}>
                  Message Received
                </h3>
                <p style={{ color: "#555", lineHeight: 1.7, fontSize: "0.92rem" }}>
                  Thank you for reaching out. We will respond to you as soon as possible. May God bless you.
                </p>
                <button className="btn-primary" style={{ marginTop: "2rem" }} onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "", message: "" }); }}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-display" style={{ fontSize: "1.8rem", color: "var(--navy)", marginBottom: "1.5rem", fontWeight: 600 }}>
                  Send a Message
                </h3>
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }} className="grid-form-2">
                    <div>
                      <label className="form-label">Full Name</label>
                      <input className="form-input" type="text" placeholder="Your full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                    </div>
                    <div>
                      <label className="form-label">Email Address</label>
                      <input className="form-input" type="email" placeholder="your@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Subject</label>
                    <select className="form-input" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} required>
                      <option value="">Select a subject</option>
                      <option>General Enquiry</option>
                      <option>Registration Assistance</option>
                      <option>Partnership / Support</option>
                      <option>Media / Photography</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="form-label">Message</label>
                    <textarea className="form-input" rows={6} placeholder="Write your message here..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required style={{ resize: "vertical" }} />
                  </div>
                  <button className="btn-primary" type="submit">
                    Send Message
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .grid-responsive { grid-template-columns: 1fr !important; }
          .grid-form-2 { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

import { useEffect } from "react";
import "./Home.css";

const features = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="10.5" cy="10.5" r="3.5" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M15 15l2.5 2.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M8 13h5M8 17h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    tag: "AI Tutor",
    title: "Ask any CS concept, get it instantly",
    desc: "Stuck on recursion, dynamic programming, or TCP/IP? Get clear, step-by-step explanations with code examples — like a senior engineer explaining it to you.",
    accent: "#2563EB",
    bg: "#EFF6FF",
    border: "#BFDBFE",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M8 12l3 3 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    tag: "Quizzes",
    title: "Test yourself on every CS topic",
    desc: "Auto-generated MCQs and flashcards covering DSA, OS, DBMS, Networks, OOP and more. Spaced repetition so you remember what matters on exam day.",
    accent: "#0EA5E9",
    bg: "#F0F9FF",
    border: "#BAE6FD",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M14 2v6h6M8 13h8M8 17h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    tag: "Smart Notes",
    title: "Notes that explain themselves",
    desc: "Paste your lecture slides or textbook content. AI summarizes key concepts, generates revision points, and links related topics — all structured for CS exams.",
    accent: "#3B82F6",
    bg: "#EFF6FF",
    border: "#BFDBFE",
  },
];

const steps = [
  {
    n: "01",
    title: "Pick your CS subject",
    desc: "Choose from DSA, Operating Systems, DBMS, Computer Networks, OOP, System Design, and more.",
  },
  {
    n: "02",
    title: "Let AI generate your study plan",
    desc: "StudyIQ creates topic-wise notes, concept maps, and practice questions tailored to your syllabus.",
  },
  {
    n: "03",
    title: "Chat, quiz, and crack your exam",
    desc: "Ask follow-up questions like talking to a mentor, take mock tests, and track weak areas until you're confident.",
  },
];

const subjects = ["DSA", "OS", "DBMS", "Networks", "OOP", "System Design", "Algorithms", "COA"];

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="siq-root">

      {/* NAV */}
      <nav className="siq-nav">
        <div className="nav-logo">
          <div className="logo-icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <rect width="20" height="20" rx="6" fill="#2563EB"/>
              <path d="M5 10l3.5 3.5L15 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="logo-text">Study<strong>IQ</strong></span>
        </div>
        <ul className="nav-links">
          <li><a href="#subjects">Subjects</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#how">How it works</a></li>
        </ul>
        <div className="nav-cta">
          <a href="/login" className="btn-ghost">Log in</a>
          <a href="/register" className="btn-primary">Start preparing</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="siq-hero">
        <div className="hero-bg" aria-hidden="true" />

        <div className="hero-inner">
          <div className="hero-badge">
            <span className="badge-dot" />
            Built for CS students &amp; exam prep
          </div>

          <h1 className="hero-heading">
            Master every<br />
            <span className="heading-accent">CS concept.</span>
          </h1>

          <p className="hero-sub">
            StudyIQ is your AI-powered prep companion for computer science —
            covering DSA, OS, DBMS, Networks, OOP and more, all in one place.
          </p>

          {/* subject tags */}
          <div className="subject-tags" id="subjects">
            {subjects.map((s) => (
              <span className="subject-tag" key={s}>{s}</span>
            ))}
          </div>

          <div className="hero-actions">
            <a href="/register" className="btn-primary btn-lg">
              Start preparing free <span className="btn-arrow">→</span>
            </a>
            <a href="#features" className="btn-outline btn-lg">See features</a>
          </div>

          <div className="hero-trust">
            <div className="trust-avatars">
              {["A", "B", "C", "D"].map((l) => (
                <div className="avatar" key={l}>{l}</div>
              ))}
            </div>
            <p>Trusted by <strong>2,000+</strong> CS students</p>
          </div>
        </div>

        {/* CHAT PREVIEW */}
        <div className="hero-visual">
          <div className="preview-card">
            <div className="preview-topbar">
              <div className="topbar-dot red" />
              <div className="topbar-dot yellow" />
              <div className="topbar-dot green" />
              <span className="topbar-title">AI Tutor — DSA</span>
            </div>

            <div className="chat-area">
              <div className="chat-msg user">
                <div className="chat-bubble user-bubble">
                  Explain quicksort with time complexity
                </div>
              </div>
              <div className="chat-msg bot">
                <div className="chat-avatar">AI</div>
                <div className="chat-bubble bot-bubble">
                  Quicksort picks a <strong>pivot</strong>, partitions the array, and recursively sorts each half.<br /><br />
                  ⏱ Average: <code>O(n log n)</code> · Worst: <code>O(n²)</code> when already sorted.
                </div>
              </div>
              <div className="chat-msg user">
                <div className="chat-bubble user-bubble">
                  When should I use mergesort instead?
                </div>
              </div>
              <div className="chat-msg bot">
                <div className="chat-avatar">AI</div>
                <div className="chat-bubble bot-bubble typing-bubble">
                  <span /><span /><span />
                </div>
              </div>
            </div>

            <div className="chat-input-row">
              <div className="chat-input-fake">Ask about any CS concept…</div>
              <button className="send-btn" aria-label="Send">
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                  <path d="M14 8L2 2l3 6-3 6 12-6z" fill="currentColor"/>
                </svg>
              </button>
            </div>
          </div>

          <div className="pill pill-top">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="7" r="7" fill="#DCFCE7"/>
              <path d="M4 7l2 2 4-4" stroke="#16A34A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            GATE score up 35%
          </div>
          <div className="pill pill-bottom">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="7" r="7" fill="#DBEAFE"/>
              <path d="M7 4v3l2 2" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            8 CS subjects covered
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="siq-features" id="features">
        <div className="section-inner">
          <div className="section-label reveal">Core features</div>
          <h2 className="section-heading reveal">Everything you need to crack CS exams</h2>
          <p className="section-sub reveal">
            Whether it's GATE, university exams, or technical interviews — StudyIQ covers every CS topic with AI-powered depth.
          </p>

          <div className="features-grid">
            {features.map((f, i) => (
              <div
                className="feat-card reveal"
                key={f.tag}
                style={{ "--accent": f.accent, "--feat-bg": f.bg, "--feat-border": f.border, animationDelay: `${i * 0.1}s` }}
              >
                <div className="feat-icon-wrap">{f.icon}</div>
                <div className="feat-tag">{f.tag}</div>
                <h3 className="feat-title">{f.title}</h3>
                <p className="feat-desc">{f.desc}</p>
                <div className="feat-arrow">Learn more <span>→</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="siq-how" id="how">
        <div className="section-inner how-inner">
          <div className="how-left">
            <div className="section-label reveal">How it works</div>
            <h2 className="section-heading reveal">From confused<br />to confident</h2>
            <p className="section-sub reveal">
              StudyIQ breaks down complex CS topics into clear, digestible chunks — then tests you until you truly know them.
            </p>
            <a href="/register" className="btn-primary reveal" style={{ marginTop: "8px", display: "inline-flex", alignItems: "center", gap: "8px" }}>
              Get started <span>→</span>
            </a>
          </div>

          <div className="how-right">
            {steps.map((step, i) => (
              <div className="step-card reveal" key={step.n} style={{ animationDelay: `${i * 0.12}s` }}>
                <div className="step-num">{step.n}</div>
                <div>
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-desc">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="siq-cta">
        <div className="cta-inner reveal">
          <h2 className="cta-heading">Ready to ace your<br />CS exam?</h2>
          <p className="cta-sub">Join thousands of CS students already preparing smarter with StudyIQ.</p>
          <div className="cta-actions">
            <a href="/register" className="btn-white btn-lg">
              Start for free <span className="btn-arrow">→</span>
            </a>
            <a href="/login" className="btn-ghost-white btn-lg">Log in</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="siq-footer">
        <div className="footer-logo">
          <div className="logo-icon">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
              <rect width="20" height="20" rx="6" fill="#2563EB"/>
              <path d="M5 10l3.5 3.5L15 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="logo-text">Study<strong>IQ</strong></span>
        </div>
        <p className="footer-copy">© 2025 StudyIQ · Built for CS students.</p>
      </footer>

    </div>
  );
}
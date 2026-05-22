import { Link } from "react-router-dom"

function LandingPage() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#030508",
      color: "#fff",
      fontFamily: "'Syne', sans-serif",
      overflowX: "hidden",
      position: "relative",
    }}>

      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Space+Mono:wght@400;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --accent: #00e5ff;
          --accent2: #7c3aed;
          --glow: rgba(0,229,255,0.18);
          --glow2: rgba(124,58,237,0.22);
          --card-bg: rgba(255,255,255,0.033);
          --border: rgba(255,255,255,0.08);
        }

        body { background: #030508; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(38px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes gradientShift {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.55; }
          50%       { opacity: 1; }
        }
        @keyframes scanline {
          0%   { transform: translateY(-100%); }
          100% { transform: translateY(100vh); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-10px); }
        }

        .hero-title {
          font-size: clamp(3rem, 8vw, 7.5rem);
          font-weight: 800;
          line-height: 1.0;
          letter-spacing: -0.03em;
          background: linear-gradient(135deg, #ffffff 0%, #a0c4ff 40%, var(--accent) 70%, #a78bfa 100%);
          background-size: 300% 300%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: gradientShift 6s ease infinite, fadeUp 0.9s ease both;
        }
        .hero-sub {
          animation: fadeUp 0.9s 0.2s ease both;
          opacity: 0;
        }
        .hero-buttons {
          animation: fadeUp 0.9s 0.4s ease both;
          opacity: 0;
        }
        .features-section {
          animation: fadeUp 0.9s 0.15s ease both;
        }
        .feature-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }
        .feature-card:hover {
          transform: translateY(-6px) scale(1.015);
          box-shadow: 0 0 40px var(--glow), 0 20px 60px rgba(0,0,0,0.5);
          border-color: rgba(0,229,255,0.3) !important;
        }
        .how-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .how-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 0 32px var(--glow2), 0 16px 48px rgba(0,0,0,0.4);
        }
        .btn-primary {
          position: relative;
          background: linear-gradient(135deg, #006aff, #00b4ff);
          color: #fff;
          border: none;
          padding: 16px 36px;
          border-radius: 14px;
          font-size: 1rem;
          font-weight: 700;
          font-family: 'Syne', sans-serif;
          cursor: pointer;
          letter-spacing: 0.03em;
          transition: all 0.25s ease;
          box-shadow: 0 0 24px rgba(0,106,255,0.45);
          overflow: hidden;
        }
        .btn-primary::after {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(255,255,255,0.12);
          opacity: 0;
          transition: opacity 0.2s;
          border-radius: 14px;
        }
        .btn-primary:hover::after { opacity: 1; }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 0 38px rgba(0,180,255,0.6); }

        .btn-ghost {
          background: rgba(255,255,255,0.06);
          color: #fff;
          border: 1px solid rgba(255,255,255,0.14);
          padding: 16px 36px;
          border-radius: 14px;
          font-size: 1rem;
          font-weight: 700;
          font-family: 'Syne', sans-serif;
          cursor: pointer;
          letter-spacing: 0.03em;
          transition: all 0.25s ease;
          backdrop-filter: blur(8px);
        }
        .btn-ghost:hover {
          background: rgba(255,255,255,0.12);
          border-color: rgba(0,229,255,0.35);
          transform: translateY(-2px);
          box-shadow: 0 0 22px var(--glow);
        }

        .btn-green {
          background: linear-gradient(135deg, #059669, #10b981);
          color: #fff;
          border: none;
          padding: 16px 36px;
          border-radius: 14px;
          font-size: 1rem;
          font-weight: 700;
          font-family: 'Syne', sans-serif;
          cursor: pointer;
          letter-spacing: 0.03em;
          transition: all 0.25s ease;
          box-shadow: 0 0 24px rgba(16,185,129,0.4);
        }
        .btn-green:hover {
          transform: translateY(-2px);
          box-shadow: 0 0 38px rgba(16,185,129,0.55);
          filter: brightness(1.1);
        }

        .badge {
          display: inline-block;
          font-family: 'Space Mono', monospace;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--accent);
          background: rgba(0,229,255,0.1);
          border: 1px solid rgba(0,229,255,0.25);
          border-radius: 99px;
          padding: 5px 14px;
          margin-bottom: 24px;
          animation: pulse-glow 3s ease-in-out infinite;
        }

        .grid-overlay {
          position: fixed;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px);
          background-size: 60px 60px;
          pointer-events: none;
          z-index: 0;
        }

        .orb {
          position: fixed;
          border-radius: 50%;
          filter: blur(120px);
          pointer-events: none;
          z-index: 0;
          animation: float 8s ease-in-out infinite;
        }

        .section-label {
          font-family: 'Space Mono', monospace;
          font-size: 0.72rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.35);
          margin-bottom: 14px;
        }

        .feature-icon {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.4rem;
          margin-bottom: 20px;
          animation: float 4s ease-in-out infinite;
        }

        .step-num {
          font-family: 'Space Mono', monospace;
          font-size: 0.75rem;
          color: var(--accent);
          background: rgba(0,229,255,0.08);
          border: 1px solid rgba(0,229,255,0.2);
          border-radius: 8px;
          padding: 3px 10px;
          display: inline-block;
          margin-bottom: 12px;
        }

        .list-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          font-size: 0.97rem;
          color: rgba(255,255,255,0.75);
          transition: color 0.2s;
        }
        .list-item:last-child { border-bottom: none; }
        .list-item:hover { color: #fff; }
        .list-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: var(--accent);
          flex-shrink: 0;
          box-shadow: 0 0 8px var(--accent);
        }

        .divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent);
          margin: 0 40px;
        }

        .stat-item {
          text-align: center;
          padding: 28px 24px;
        }
        .stat-num {
          font-size: 2.8rem;
          font-weight: 800;
          letter-spacing: -0.04em;
          background: linear-gradient(135deg, #fff, var(--accent));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          line-height: 1;
          margin-bottom: 6px;
        }
        .stat-label {
          font-family: 'Space Mono', monospace;
          font-size: 0.68rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.38);
        }
      `}</style>

      {/* Background Effects */}
      <div className="grid-overlay" />
      <div className="orb" style={{ width: 600, height: 600, background: "rgba(0,100,255,0.12)", top: -200, left: -200 }} />
      <div className="orb" style={{ width: 500, height: 500, background: "rgba(124,58,237,0.1)", top: "40%", right: -150, animationDelay: "3s" }} />
      <div className="orb" style={{ width: 400, height: 400, background: "rgba(0,229,255,0.07)", bottom: "10%", left: "30%", animationDelay: "5s" }} />

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0,
        zIndex: 50,
        padding: "18px 48px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: "rgba(3,5,8,0.7)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 30, height: 30, borderRadius: 8,
            background: "linear-gradient(135deg, #006aff, #00e5ff)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "0.8rem", fontWeight: 800,
          }}>AI</div>
          <span style={{ fontWeight: 700, fontSize: "1.05rem", letterSpacing: "-0.01em" }}>RecruitAI</span>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <Link to="/candidate-register" style={{ textDecoration: "none" }}>
            <button className="btn-primary" style={{ padding: "10px 22px", fontSize: "0.88rem" }}>Get Started</button>
          </Link>
          <Link to="/login" style={{ textDecoration: "none" }}>
            <button className="btn-ghost" style={{ padding: "10px 22px", fontSize: "0.88rem" }}>Sign In</button>
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section style={{
        position: "relative", zIndex: 1,
        paddingTop: "180px", paddingBottom: "120px",
        textAlign: "center",
        padding: "180px 40px 120px",
      }}>
        <div className="badge">✦ Intelligent Hiring Platform</div>

        <h1 className="hero-title" style={{ maxWidth: 1200, margin: "0 auto 8px" }}>
          AI Recruitment<br />
          <span style={{ WebkitTextFillColor: "transparent", background: "linear-gradient(90deg, #00e5ff, #7c3aed)", WebkitBackgroundClip: "text", backgroundClip: "text" }}>
            Platform
          </span>
        </h1>

        <p className="hero-sub" style={{
          color: "rgba(255,255,255,0.48)",
          fontSize: "clamp(1rem, 2vw, 1.25rem)",
          maxWidth: 680,
          margin: "28px auto 0",
          lineHeight: 1.75,
          fontFamily: "'Space Mono', monospace",
          fontWeight: 400,
        }}>
          Resume analysis · Semantic search · ATS optimization ·<br />
          Recruiter AI · Intelligent job matching
        </p>

        <div className="hero-buttons" style={{
          display: "flex", justifyContent: "center", gap: 14,
          marginTop: 52, flexWrap: "wrap",
        }}>
          <Link to="/candidate-register" style={{ textDecoration: "none" }}>
            <button className="btn-primary">Candidate Register</button>
          </Link>
          <Link to="/login" style={{ textDecoration: "none" }}>
            <button className="btn-ghost">Candidate Login</button>
          </Link>
          <Link to="/login" style={{ textDecoration: "none" }}>
            <button className="btn-green">Recruiter Login</button>
          </Link>
        </div>

        {/* Floating stat bar */}
        <div style={{
          display: "inline-flex",
          marginTop: 72,
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: 20,
          backdropFilter: "blur(16px)",
          overflow: "hidden",
          flexWrap: "wrap",
          justifyContent: "center",
        }}>
          
        </div>
      </section>

      <div className="divider" />

      {/* FEATURES */}
      <section style={{ position: "relative", zIndex: 1, padding: "100px 40px" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div className="section-label">Core Capabilities</div>
          <h2 style={{
            fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
          }}>AI Features</h2>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 20,
          maxWidth: 1200,
          margin: "0 auto",
        }}>
          {[
            {
              icon: "⚡",
              iconBg: "linear-gradient(135deg, #1e3a8a, #1d4ed8)",
              title: "ATS Analysis",
              desc: "AI-powered ATS resume scoring, optimization insights, and recruiter readiness analysis.",
              accent: "#60a5fa",
            },
            {
              icon: "🔍",
              iconBg: "linear-gradient(135deg, #4c1d95, #7c3aed)",
              title: "Semantic Search",
              desc: "Find the best candidates using vector embeddings and AI semantic matching.",
              accent: "#a78bfa",
            },
            {
              icon: "🤖",
              iconBg: "linear-gradient(135deg, #164e63, #0891b2)",
              title: "Recruiter AI Chat",
              desc: "Ask AI recruiters questions about candidates, skills, and hiring recommendations.",
              accent: "#22d3ee",
            },
            {
              icon: "🎯",
              iconBg: "linear-gradient(135deg, #064e3b, #059669)",
              title: "AI Job Match",
              desc: "Match resumes with job descriptions using intelligent AI ranking algorithms.",
              accent: "#34d399",
            },
          ].map((f, i) => (
            <div key={i} className="feature-card" style={{
              background: "var(--card-bg)",
              border: "1px solid var(--border)",
              borderRadius: 24,
              padding: "36px 30px",
              position: "relative",
              overflow: "hidden",
              backdropFilter: "blur(12px)",
            }}>
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: 1,
                background: `linear-gradient(90deg, transparent, ${f.accent}55, transparent)`,
              }} />
              <div className="feature-icon" style={{ background: f.iconBg, animationDelay: `${i * 0.8}s` }}>{f.icon}</div>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: 14, letterSpacing: "-0.01em" }}>{f.title}</h3>
              <p style={{ color: "rgba(255,255,255,0.48)", lineHeight: 1.72, fontSize: "0.93rem" }}>{f.desc}</p>
              <div style={{
                position: "absolute", bottom: 0, right: 0,
                width: 100, height: 100,
                background: `radial-gradient(circle, ${f.accent}18, transparent 70%)`,
                borderRadius: "50%",
                transform: "translate(30%, 30%)",
              }} />
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* HOW IT WORKS */}
      <section style={{ position: "relative", zIndex: 1, padding: "100px 40px" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div className="section-label">Process</div>
          <h2 style={{
            fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
          }}>How It Works</h2>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 24,
          maxWidth: 1000,
          margin: "0 auto",
        }}>
          {[
            {
              tag: "FOR CANDIDATES",
              title: "Get Discovered",
              color: "#006aff",
              glowColor: "rgba(0,106,255,0.15)",
              steps: [
                "Register account",
                "Upload resume",
                "Get ATS analysis",
                "Improve resume quality",
                "Become searchable by recruiters",
              ],
            },
            {
              tag: "FOR RECRUITERS",
              title: "Hire Smarter",
              color: "#7c3aed",
              glowColor: "rgba(124,58,237,0.15)",
              steps: [
                "Search candidates semantically",
                "Use AI recruiter assistant",
                "Match jobs automatically",
                "Analyze ATS scores",
                "Download candidate reports",
              ],
            },
          ].map((card, i) => (
            <div key={i} className="how-card" style={{
              background: "var(--card-bg)",
              border: "1px solid var(--border)",
              borderRadius: 28,
              padding: "40px 36px",
              position: "relative",
              overflow: "hidden",
              backdropFilter: "blur(12px)",
            }}>
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: 3,
                background: `linear-gradient(90deg, transparent, ${card.color}, transparent)`,
                opacity: 0.7,
              }} />
              <div style={{
                position: "absolute", top: -60, right: -60,
                width: 200, height: 200,
                background: card.glowColor,
                borderRadius: "50%",
                filter: "blur(60px)",
              }} />
              <div className="step-num">{card.tag}</div>
              <h3 style={{ fontSize: "1.8rem", fontWeight: 800, marginBottom: 28, letterSpacing: "-0.02em" }}>{card.title}</h3>
              <div>
                {card.steps.map((step, j) => (
                  <div key={j} className="list-item">
                    <div className="list-dot" style={{ background: card.color, boxShadow: `0 0 8px ${card.color}` }} />
                    {step}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section style={{
        position: "relative", zIndex: 1,
        padding: "80px 40px 120px",
        textAlign: "center",
      }}>
        <div style={{
          maxWidth: 700,
          margin: "0 auto",
          background: "linear-gradient(135deg, rgba(0,106,255,0.08), rgba(124,58,237,0.1))",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: 32,
          padding: "64px 48px",
          position: "relative",
          overflow: "hidden",
          backdropFilter: "blur(20px)",
        }}>
          <div style={{
            position: "absolute", inset: 0,
            background: "radial-gradient(ellipse at 50% -20%, rgba(0,180,255,0.12), transparent 70%)",
            pointerEvents: "none",
          }} />
          <h2 style={{
            fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1.15,
            marginBottom: 16,
          }}>Ready to hire with AI?</h2>
          <p style={{ color: "rgba(255,255,255,0.45)", marginBottom: 36, lineHeight: 1.7, fontFamily: "'Space Mono', monospace", fontSize: "0.88rem" }}>
            Join thousands of candidates and recruiters using<br />next-generation AI to connect talent with opportunity.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/candidate-register" style={{ textDecoration: "none" }}>
              <button className="btn-primary">Start as Candidate</button>
            </Link>
            <Link to="/login" style={{ textDecoration: "none" }}>
              <button className="btn-green">Start as Recruiter</button>
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        position: "relative", zIndex: 1,
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "28px 48px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 16,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 24, height: 24, borderRadius: 6,
            background: "linear-gradient(135deg, #006aff, #00e5ff)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "0.65rem", fontWeight: 800,
          }}>AI</div>
          <span style={{ fontWeight: 700, fontSize: "0.9rem" }}>RecruitAI</span>
        </div>
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.68rem", color: "rgba(255,255,255,0.2)", letterSpacing: "0.08em" }}>
          INTELLIGENT HIRING · POWERED BY AI
        </span>
      </footer>
    </div>
  )
}

export default LandingPage

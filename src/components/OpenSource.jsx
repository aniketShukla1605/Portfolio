import { useEffect, useRef } from "react";

const COLORS = ["#FF4D1C", "#4DFFB4", "#FFD14D", "#BD8CF7"];

const contributions = [
  {
    id: 1,
    status: "merged",
    repo: "TanbirRamim/open-source-radar",
    pr: 764,
    title: "Unit tests for the weekly digest script",
    description:
      "Wrote unit tests for the script's main() entry point, covering the --dry-run path and the empty-week early return. Tests are isolated from the network and real data using mocks, temporary JSON fixtures, and captured stdout. All 20 tests and Ruff checks passed before merge. Resolved issue #761.",
    tech: ["Python", "unittest", "unittest.mock", "Ruff"],
    meta: "Dec 2026",
    link: "https://github.com/TanbirRamim/open-source-radar/pull/764",
  },
  {
    id: 2,
    status: "merged",
    repo: "GiZano/leetcode-journey-template",
    pr: 28,
    title: "Java language support",
    description:
      "Added a Java starter template and a local test runner to the repository. Addressed code-review feedback and got CI passing before merge.",
    tech: ["Java", "CI", "Test Runner"],
    meta: "Nov 2026",
    link: "https://github.com/GiZano/leetcode-journey-template/pull/28",
  },
  {
    id: 3,
    status: "merged",
    repo: "Vicente-MD/jev-resilience",
    pr: 13,
    title: "add troubleshooting checklist for unscreened responses",
    description: 
    "Added a troubleshooting checklist to the README covering keyless configuration, Spring proxy behavior, and fail-open handling, with verified demo responses.",
    tech: ["Java", "Spring Boot", "Resilience4j"],
    meta: "Dec 2026",
    link: "https://github.com/Vicente-MD/jev-resilience/pull/13"
  },
  {
    id: 4,
    status: "pending",
    repo: "TheAlgorithms/Java",
    pr: 7773,
    title: "Add TicTacToe and Connect Four games",
    description:
      "The puzzles and games package only had two games. Added TicTacToe (with a Negamax-based optimal move finder) and Connect Four (gravity-based disc placement, win detection checked from the last placed disc), both with JUnit 5 test classes.",
    tech: ["Java", "JUnit 5", "Negamax", "Algorithms"],
    meta: "+506 · 4 files",
    link: "https://github.com/TheAlgorithms/Java/pull/7773",
  },
  {
    id: 5,
    status: "pending",
    repo: "iluwatar/java-design-patterns-vuepress-web",
    pr: 122,
    title: "Exclude directories without README from pattern catalog",
    description:
      "This site is the frontend for the Java Design Patterns repository. The generated catalog showed an empty bullet linking to the assets directory. Since every real pattern directory has a README, I updated the filter in index.sh to include only those, and verified the Spanish, Korean, and Chinese catalogs.",
    tech: ["Shell", "VuePress", "Bug Fix"],
    meta: "+1 −1 · 1 file",
    link: "https://github.com/iluwatar/java-design-patterns-vuepress-web/pull/122",
  },
  {
    id: 6,
    status: "pending",
    repo: "Dheeraj07-cmd/OmnibusAI",
    pr: 1,
    title: "README, Google OAuth and password reset",
    description:
      "OmnibusAI is our final-year major project: a developer assistant that generates and reviews code and files, with a chatbot. I added Google OAuth login, a password reset flow with email tokens, and the missing README.",
    tech: ["Spring Boot", "OAuth 2.0", "Java", "React"],
    meta: "+1,113 −9 · 22 files",
    link: "https://github.com/Dheeraj07-cmd/OmnibusAI/pull/1",
  }
];

function StatusBadge({ status, color }) {
  return (
    <span
      style={{
        fontFamily: "'DM Mono', monospace",
        fontSize: "10px",
        letterSpacing: "3px",
        textTransform: "uppercase",
        color,
        border: `1px solid ${color}44`,
        padding: "4px 10px",
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
      }}
    >
      <span
        style={{
          width: "6px",
          height: "6px",
          borderRadius: "50%",
          background: color,
          display: "block",
          animation: status === "pending" ? "blink 1.6s step-end infinite" : "none",
        }}
      />
      {status === "merged" ? "Merged" : "Pending"}
    </span>
  );
}

function ContributionCard({ item, index }) {
  const accent = COLORS[index % COLORS.length];

  return (
    <div className="reveal" style={{ height: "100%", display: "flex" }}>
      <a
        href={item.link}
        target="_blank"
        rel="noreferrer"
        style={{ textDecoration: "none", display: "flex", flex: 1 }}
      >
        <div
          style={{
            background: "#0F0F0F",
            border: "1px solid rgba(255,255,255,0.06)",
            padding: "36px",
            transition: "all 0.4s cubic-bezier(0.25,0.46,0.45,0.94)",
            position: "relative",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            boxSizing: "border-box",
            width: "100%",
          }}
          onMouseEnter={e => {
            const c = e.currentTarget;
            c.style.borderColor = accent;
            c.style.transform = "translateY(-6px)";
            c.style.boxShadow = `0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px ${accent}22`;
          }}
          onMouseLeave={e => {
            const c = e.currentTarget;
            c.style.borderColor = "rgba(255,255,255,0.06)";
            c.style.transform = "translateY(0)";
            c.style.boxShadow = "none";
          }}
        >
          {/* Top row */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              flexWrap: "wrap",
              gap: "12px",
              marginBottom: "28px",
            }}
          >
            <StatusBadge status={item.status} color={accent} />
            <span
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "11px",
                color: "#444",
              }}
            >
              {item.meta}
            </span>
          </div>

          {/* Repo + PR number */}
          <div
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "11px",
              letterSpacing: "1px",
              color: "#555",
              marginBottom: "12px",
              wordBreak: "break-word",
            }}
          >
            {item.repo} <span style={{ color: accent }}>#{item.pr}</span>
          </div>

          {/* Title */}
          <h3
            style={{
              fontSize: "clamp(20px, 2.4vw, 26px)",
              fontWeight: 800,
              letterSpacing: "-1px",
              color: "#F5F0E8",
              marginBottom: "16px",
              lineHeight: 1.15,
            }}
          >
            {item.title}
          </h3>

          {/* Description */}
          <p
            style={{
              fontSize: "14px",
              lineHeight: 1.7,
              color: "#555",
              marginBottom: "28px",
            }}
          >
            {item.description}
          </p>

          {/* Tech tags */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "28px" }}>
            {item.tech.map((t, i) => (
              <span
                key={i}
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "10px",
                  letterSpacing: "1px",
                  color: "#444",
                  border: "1px solid #222",
                  padding: "4px 10px",
                  textTransform: "uppercase",
                }}
              >
                {t}
              </span>
            ))}
          </div>

          {/* Link */}
          <div
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "11px",
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: accent,
              marginTop: "auto",
              paddingTop: "16px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            View Pull Request
            <span style={{ fontSize: "16px" }}>↗</span>
          </div>
        </div>
      </a>
    </div>
  );
}

function GroupLabel({ color, children, count }) {
  return (
    <div
      className="reveal"
      style={{
        fontFamily: "'DM Mono', monospace",
        fontSize: "11px",
        letterSpacing: "4px",
        textTransform: "uppercase",
        color,
        display: "flex",
        alignItems: "center",
        gap: "16px",
        margin: "0 0 24px",
      }}
    >
      <span style={{ display: "block", width: "40px", height: "1px", background: color }} />
      {children}
      <span style={{ color: "#333" }}>({count})</span>
    </div>
  );
}

export default function OpenSource() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add("visible");
      }),
      { threshold: 0.1 }
    );
    const els = sectionRef.current?.querySelectorAll(".reveal");
    els?.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const merged = contributions.filter(c => c.status === "merged");
  const pending = contributions.filter(c => c.status === "pending");

  return (
    <section
      id="opensource"
      ref={sectionRef}
      style={{
        padding: "80px 40px 120px",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        background: "linear-gradient(to bottom, #0D0D0D, #0A0A0A)",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginBottom: "64px",
          flexWrap: "wrap",
          gap: "24px",
        }}
      >
        <div>
          <div
            className="reveal"
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "11px",
              letterSpacing: "4px",
              color: "#FF4D1C",
              textTransform: "uppercase",
              marginBottom: "20px",
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <span style={{ display: "block", width: "40px", height: "1px", background: "#FF4D1C" }} />
            Open Source
          </div>
          <h2
            className="reveal"
            style={{
              fontSize: "clamp(36px, 6vw, 80px)",
              fontWeight: 800,
              letterSpacing: "-3px",
              lineHeight: 1,
            }}
          >
            Contributions
          </h2>
        </div>
        <div
          className="reveal"
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "12px",
            color: "#333",
            textAlign: "right",
          }}
        >
          {merged.length} merged<br />
          <span style={{ color: "#FF4D1C" }}>{pending.length} in review</span>
        </div>
      </div>

      <div style={{ maxWidth: "1500px", margin: "0 auto" }}>
        <GroupLabel color="#FF4D1C" count={merged.length}>Merged</GroupLabel>
        <div className="oss-grid" style={{ marginBottom: "64px" }}>
          {merged.map(item => (
            <ContributionCard key={item.id} item={item} index={contributions.indexOf(item)} />
          ))}
        </div>

        <GroupLabel color="#FF4D1C" count={pending.length}>Pending review</GroupLabel>
        <div className="oss-grid">
          {pending.map(item => (
            <ContributionCard key={item.id} item={item} index={contributions.indexOf(item)} />
          ))}
        </div>

        {/* GitHub profile link */}
        <div className="reveal" style={{ marginTop: "56px" }}>
          <a
            href="https://github.com/aniketshukla1605"
            target="_blank"
            rel="noreferrer"
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "12px",
              letterSpacing: "2px",
              color: "#F5F0E8",
              textDecoration: "none",
              textTransform: "uppercase",
              display: "inline-flex",
              alignItems: "center",
              gap: "12px",
              borderBottom: "1px solid rgba(255,255,255,0.2)",
              paddingBottom: "8px",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.color = "#FF4D1C";
              e.currentTarget.style.borderBottomColor = "#FF4D1C";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.color = "#F5F0E8";
              e.currentTarget.style.borderBottomColor = "rgba(255,255,255,0.2)";
            }}
          >
            All activity on GitHub ↗
          </a>
        </div>
      </div>

      <style>{`
        .oss-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(min(100%, 420px), 1fr));
          gap: 24px;
          align-items: stretch;
        }
        .oss-grid > * { min-width: 0; }
        @media (max-width: 600px) {
          #opensource { padding-left: 24px !important; padding-right: 24px !important; }
        }
      `}</style>
    </section>
  );
}

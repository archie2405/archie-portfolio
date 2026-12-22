import { useEffect, useState } from "react";

const githubUser = "archie2405";
const leetCodeUser = "archie_24";

const formatEvent = (event) => {
  const repo = event.repo?.name || "a repository";
  const labels = {
    PushEvent: "Pushed new code to",
    CreateEvent: "Created",
    WatchEvent: "Starred",
    PullRequestEvent: "Opened a pull request in",
    IssuesEvent: "Updated an issue in",
  };
  return `${labels[event.type] || "Worked in"} ${repo}`;
};

export default function LiveActivity() {
  const [github, setGithub] = useState({ loading: true, events: [], profile: null });
  const [leetcode, setLeetcode] = useState({ loading: true, solved: null });

  useEffect(() => {
    fetch(`https://api.github.com/users/${githubUser}/events/public?per_page=100`)
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((events) => setGithub({ loading: false, events, profile: true }))
      .catch(() => setGithub({ loading: false, events: [], profile: false }));

    fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `query getUserProfile($username: String!) {
          matchedUser(username: $username) {
            submitStats: submitStatsGlobal {
              acSubmissionNum { difficulty count }
            }
          }
        }`,
        variables: { username: leetCodeUser },
      }),
    })
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((data) => {
        const stats = data?.data?.matchedUser?.submitStats?.acSubmissionNum;
        const solved = stats?.find((item) => item.difficulty === "All")?.count;
        setLeetcode({ loading: false, solved: Number.isFinite(solved) ? solved : null });
      })
      .catch(() => setLeetcode({ loading: false, solved: null }));
  }, []);

  const consistencyDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - (6 - index));
    const key = date.toISOString().slice(0, 10);
    const active = github.events.some((event) => event.created_at?.slice(0, 10) === key);
    return {
      key,
      active,
      label: date.toLocaleDateString("en-US", { weekday: "short" }),
      today: index === 6,
    };
  });

  return (
    <section id="activity" className="section-padding" style={{ position: "relative", zIndex: 10 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <p style={{ color: "#67E8F9", fontSize: "0.75rem", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
          Live activity
        </p>
        <h2 style={{ color: "#F5F5F7", fontSize: "clamp(2rem, 4vw, 3.5rem)", marginBottom: "2rem", lineHeight: 1.05 }}>
          Building in public. <span className="gradient-text">Learning out loud.</span>
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", gap: "1.25rem" }}>
          <article className="glass-card" style={{ padding: "1.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", marginBottom: "1.25rem" }}>
              <div>
                <p style={{ color: "#F5F5F7", fontWeight: 700, marginBottom: "0.2rem" }}>GitHub</p>
                <p style={{ color: "rgba(245,245,247,0.5)", fontSize: "0.85rem" }}>@{githubUser} · public activity</p>
              </div>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#22C55E", boxShadow: "0 0 14px #22C55E" }} />
            </div>
            <div style={{ marginBottom: "1.25rem", padding: "0.85rem", borderRadius: 12, background: "rgba(34,197,94,0.06)", border: "1px solid rgba(34,197,94,0.14)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.65rem" }}>
                <span style={{ color: "rgba(245,245,247,0.62)", fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>7-day consistency</span>
                <span style={{ color: "#86EFAC", fontSize: "0.72rem" }}>Green = active</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "0.45rem" }}>
                {consistencyDays.map((day) => (
                  <div key={day.key} style={{ display: "grid", justifyItems: "center", gap: "0.35rem", flex: 1 }}>
                    <span
                      title={`${day.label}: ${day.active ? "public GitHub activity" : "no public activity"}`}
                      style={{
                        width: 13,
                        height: 13,
                        borderRadius: "50%",
                        background: day.active ? "#22C55E" : "rgba(255,255,255,0.12)",
                        border: day.today ? "2px solid #A5F3FC" : "1px solid rgba(255,255,255,0.1)",
                        boxShadow: day.active ? "0 0 12px rgba(34,197,94,0.8)" : "none",
                      }}
                    />
                    <span style={{ color: day.today ? "#A5F3FC" : "rgba(245,245,247,0.42)", fontSize: "0.62rem" }}>{day.label[0]}</span>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: "grid", gap: "0.7rem", minHeight: 92 }}>
              {github.loading && <p style={{ color: "rgba(245,245,247,0.55)" }}>Loading recent activity…</p>}
              {!github.loading && github.events.length > 0 && github.events.map((event) => (
                <a
                  key={event.id}
                  href={`https://github.com/${event.repo?.name || githubUser}`}
                  target="_blank"
                  rel="noreferrer"
                  title={`Open ${event.repo?.name || "repository"} on GitHub`}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.55rem",
                    color: "rgba(245,245,247,0.72)",
                    fontSize: "0.88rem",
                    lineHeight: 1.45,
                    textDecoration: "none",
                    padding: "0.15rem 0",
                    borderRadius: 6,
                    transition: "color 0.2s ease, transform 0.2s ease",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "#A5F3FC"; e.currentTarget.style.transform = "translateX(4px)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(245,245,247,0.72)"; e.currentTarget.style.transform = "translateX(0)"; }}
                >
                  <span aria-hidden="true" style={{ width: 6, height: 6, flex: "0 0 auto", borderRadius: "50%", marginTop: "0.42rem", background: "#A78BFA", boxShadow: "0 0 8px rgba(167,139,250,0.85)" }} />
                  <span>{formatEvent(event)}</span>
                </a>
              ))}
              {!github.loading && github.events.length === 0 && <p style={{ color: "rgba(245,245,247,0.55)" }}>Visit GitHub to see the latest work.</p>}
            </div>
            <a href={`https://github.com/${githubUser}`} target="_blank" rel="noreferrer" className="btn-outline" style={{ marginTop: "1.25rem", textDecoration: "none", fontSize: "0.8rem", padding: "0.55rem 1rem" }}>View GitHub</a>
          </article>

          <article className="glass-card" style={{ padding: "1.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", marginBottom: "1.25rem" }}>
              <div>
                <p style={{ color: "#F5F5F7", fontWeight: 700, marginBottom: "0.2rem" }}>LeetCode</p>
                <p style={{ color: "rgba(245,245,247,0.5)", fontSize: "0.85rem" }}>@{leetCodeUser} · problem solving</p>
              </div>
              <span style={{ color: "#F59E0B", fontSize: "1.5rem" }}>⌘</span>
            </div>
            <div style={{ minHeight: 92, display: "flex", alignItems: "center", gap: "1rem" }}>
              <span style={{ color: "#F5F5F7", fontFamily: "'Syne', sans-serif", fontSize: "clamp(2.8rem, 7vw, 4.5rem)", fontWeight: 800 }}>
                {leetcode.loading ? "…" : leetcode.solved ?? "—"}
              </span>
              <p style={{ color: "rgba(245,245,247,0.6)", lineHeight: 1.5 }}>problems solved<br />and counting</p>
            </div>
            <a href={`https://leetcode.com/${leetCodeUser}/`} target="_blank" rel="noreferrer" className="btn-outline" style={{ marginTop: "1.25rem", textDecoration: "none", fontSize: "0.8rem", padding: "0.55rem 1rem" }}>View LeetCode</a>
          </article>
        </div>
      </div>
    </section>
  );
}

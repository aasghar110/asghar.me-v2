const rows = [
  {
    year: "2024",
    span: "Oct 2024 — Present",
    role: "Software Engineer",
    co: "Digital Dividend Global",
    bullets: [
      "Took ownership of Spring Boot Microservices EdTech platform (Saudi Arabia) — led new feature development, maintenance, and critical bug fixes using RabbitMQ and Redis in a Dockerized environment.",
      "Collaborated on architecture and build of a Modular Monolith .NET Core application for UK security management, managing end-to-end Azure Infrastructure setup.",
      "Resolved critical database bottleneck on a high-traffic quiz platform, optimizing indexing to reduce result page load time by 60%.",
    ],
  },
  {
    year: "2023",
    span: "Jun 2023 — Sep 2024",
    role: "Associate Software Engineer",
    co: "GentecSoft",
    bullets: [
      "Migrated legacy desktop ERP modules to modern cloud-based web application using .NET Core and Blazor WebAssembly, improving access for 300+ local clients with zero data loss.",
      "Built real-time industrial transport tracking solution for the sugar industry with vehicle tracking, digital approval workflows, and reporting.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="exp">
      <div className="exp-head reveal">
        <div className="section-label">Experience · 005</div>
        <h2>
          The <em>r&eacute;sum&eacute;</em>, abridged.
        </h2>
      </div>
      <div className="exp-list">
        {rows.map((r, i) => (
          <div
            key={i}
            className="exp-row reveal"
            style={{ transitionDelay: `${i * 0.08}s` }}
          >
            <div className="exp-year">
              {r.year}
              <span className="span">{r.span}</span>
            </div>
            <div>
              <div className="exp-role">{r.role}</div>
              <div className="exp-co">— {r.co}</div>
              <ul className="exp-bullets">
                {r.bullets.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

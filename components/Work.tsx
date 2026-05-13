import React from "react";
import Image from "next/image";

/* ---------- ProjectVisual (only for invo.pk) ---------- */
function ProjectVisual() {
  return (
    <div className="project-visual browser">
      <div className="browser-bar">
        <span className="dot" />
        <span className="dot" />
        <span className="dot" />
        <span className="url">invo.pk/dashboard</span>
      </div>
      <div className="project-screenshot-img">
        <Image
          src="/invo-dashboard.png"
          alt="invo.pk dashboard — Invoicing, Billing & POS SaaS"
          fill
          sizes="(max-width: 900px) 100vw, 58vw"
          style={{ objectFit: "contain", objectPosition: "top center" }}
        />
      </div>
    </div>
  );
}

/* ---------- Project ---------- */
interface ProjectProps {
  idx: number;
  total: number;
  title: string;
  accent?: string;
  live: boolean;
  pills: string[];
  desc: string;
  tone: string;
  href?: string;
}

function Project({
  idx,
  total,
  title,
  accent,
  live,
  pills,
  desc,
  tone,
  href,
}: ProjectProps) {
  return (
    <article className={`project ${!live ? "project--text-only" : ""}`} data-tone={tone}>
      <div className="project-side">
        <div className="project-index reveal">
          <span>
            — Project {String(idx).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>
          {live && (
            <span className="live">
              <span className="dot" />
              Live
            </span>
          )}
        </div>
        <h3 className="project-title reveal delay-1">
          {title}
          {accent && <em>{accent}</em>}
        </h3>
        <div className="project-pills reveal delay-2">
          {pills.map((p) => (
            <span key={p}>{p}</span>
          ))}
        </div>
        <p className="project-desc reveal delay-3">{desc}</p>
        <a
          href={live ? href : "#contact"}
          className="project-cta reveal delay-4"
          {...(live ? { target: "_blank", rel: "noreferrer" } : {})}
        >
          <span>{live ? "Visit Live" : "Ask about this work"}</span>
          <span className="arrow">&rarr;</span>
        </a>
      </div>
      {live && (
        <div className="project-visual-wrap reveal delay-2">
          <ProjectVisual />
        </div>
      )}
    </article>
  );
}

/* ---------- Work ---------- */
const projects = [
  {
    title: "invo",
    accent: ".pk",
    live: true,
    tone: "a",
    href: "https://invo.pk",
    pills: [".NET Core", "React 19", "PostgreSQL", "Multi-tenant", "AWS"],
    desc: "Multi-Tenant Invoicing, Billing & POS SaaS for Pakistani businesses. Multi-Branch Resource Management, Bulk Operations, Role-Based Access Control, responsive UI with Dark/Light Mode and Multi-Language Support (i18n). Deployed on AWS (Elastic Beanstalk + S3).",
  },
  {
    title: "Enterprise EdTech",
    live: false,
    tone: "b",
    pills: ["Spring Boot", "Microservices", "RabbitMQ", "Redis", "Docker"],
    desc: "Enterprise EdTech platform for Saudi Arabia. Took ownership of existing Spring Boot Microservices system, leading development of new features, maintenance, and critical bug fixes. Leveraged RabbitMQ and Redis in a Dockerized environment for complex financial modules like Student Wallets and Direct Bank Transfers.",
  },
  {
    title: "UK Security System",
    live: false,
    tone: "c",
    pills: [".NET Core", "Modular Monolith", "Azure"],
    desc: "Collaborated on architecture and build of a Modular Monolith .NET Core application for a UK security operator. Implemented guard rostering, automated check-call verification, and reporting. Managed end-to-end Azure Infrastructure setup.",
  },
  {
    title: "SME Investment Portal",
    live: false,
    tone: "b",
    pills: ["Node.js", "React", "PostgreSQL", "Express"],
    desc: "Architected and built a scalable investment portal from scratch for SMEs and investors in under one month using PERN Stack (PostgreSQL, Express, React, Node.js) and Agentic AI tools.",
  },
  {
    title: "KidzSearch",
    live: false,
    tone: "a",
    pills: ["Flutter", ".NET Core", "Dlib", "ML"],
    desc: "Cross-platform missing child platform built as a Final Year Project. Real-time Face Recognition using Dlib, dashboard with location-based sorting and automated alerts.",
  },
];

export default function Work() {
  return (
    <>
      <section id="work" className="work-intro">
        <div className="section-label reveal">Featured Work · 004</div>
        <h2 className="reveal delay-1">
          Selected
          <br />
          <em>shipped</em> work.
        </h2>
        <p className="lead reveal delay-2">
          Five projects that span SaaS, enterprise platforms, and
          mission-critical systems — each one shipped, instrumented and handed
          off.
        </p>
      </section>
      {projects.map((p, i) => (
        <Project key={p.title} idx={i + 1} total={projects.length} {...p} />
      ))}
    </>
  );
}

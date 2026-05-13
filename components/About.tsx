"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";

/* ---------- CountUp ---------- */
function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          const dur = 1600;
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - t, 4);
            setN(Math.round(eased * to));
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          io.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [to]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

/* ---------- About ---------- */
export default function About() {
  const techs = [
    "C# / .NET",
    "Spring Boot",
    "Node.js",
    "TypeScript",
    "React",
    "Angular",
    "Azure",
    "AWS",
    "Docker",
    "PostgreSQL",
    "Redis",
    "RabbitMQ",
  ];

  const photoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf: number;
    const on = () => {
      if (!photoRef.current) return;
      const rect = photoRef.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const center = rect.top + rect.height / 2;
      const off = (center - vh / 2) / vh;
      const y = Math.max(-1, Math.min(1, off)) * -22;
      photoRef.current.style.transform = `translateY(${y}px)`;
    };
    const loop = () => {
      on();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section id="about" className="about">
      <div className="about-photo-col reveal">
        <div className="about-photo-wrap">
          <div ref={photoRef} style={{ width: "100%", height: "100%" }}>
            <div className="about-photo duotone">
              <Image
                src="/ali-portrait.png"
                alt="Ali Asghar portrait"
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
          <div className="about-shape" />
          <div className="about-shape stripe" />
          <div className="about-photo-tag">PORTRAIT / 02</div>
          <div className="about-photo-tag2">— ALI ASGHAR / 2026</div>
        </div>
      </div>
      <div className="about-content">
        <div className="section-label reveal">About · 002</div>
        <h2 className="about-heading reveal delay-1">
          Tech-adaptive
          <br />
          engineer
          <br />
          <em>with a product brain.</em>
        </h2>
        <div className="about-body reveal delay-2">
          <p>
            I&apos;m Ali — a Tech-Adaptive Software Engineer with 3 years of
            experience building enterprise applications. A continuous learner
            specializing in <strong>.NET Core and Java Spring Boot</strong>,
            with practical experience in Node.js. Skilled in designing scalable
            architectures like <strong>Microservices and Modular Monoliths</strong>,
            and delivering full-stack solutions using React and Angular.
          </p>
          <p>
            Experienced in cloud development on{" "}
            <strong>Azure and AWS</strong>, utilizing Docker and CI/CD pipelines
            for automated deployments. Proven track record of optimizing database
            performance and leading complex backend integrations to{" "}
            <strong>drive business value</strong>.
          </p>
        </div>
        <div className="stats reveal delay-3">
          <div>
            <div className="stat-num">
              <CountUp to={3} />
              <span className="plus">+</span>
            </div>
            <div className="stat-label">Years Engineering</div>
          </div>
          <div>
            <div className="stat-num">
              <CountUp to={10} />
              <span className="plus">+</span>
            </div>
            <div className="stat-label">Projects Delivered</div>
          </div>
          <div>
            <div className="stat-num">
              <CountUp to={1} />
            </div>
            <div className="stat-label">Live SaaS Product</div>
          </div>
        </div>
        <div className="techs reveal delay-4">
          {techs.map((t) => (
            <span key={t} className="tech-chip">
              <svg viewBox="0 0 8 8" width="8" height="8">
                <circle cx="4" cy="4" r="3" fill="#6366F1" />
              </svg>
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

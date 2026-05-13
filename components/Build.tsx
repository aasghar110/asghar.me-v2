"use client";

import { useRef, useEffect, useState } from "react";
import {
  ServerIcon,
  LayersIcon,
  CloudIcon,
  SaasIcon,
  ApiIcon,
} from "@/lib/icons";

type IconComponent = React.ComponentType<React.SVGProps<SVGSVGElement>>;

interface BuildCard {
  n: string;
  t: string;
  d: string;
  tags: string[];
  icon: IconComponent;
}

const cards: BuildCard[] = [
  {
    n: "01",
    t: "Backend Systems",
    d: "Production-grade services in .NET Core, Spring Boot and Node.js (Express). Microservices, Modular Monoliths, and resilient APIs.",
    tags: [".NET Core", "Spring Boot", "Node.js", "Microservices", "Modular Monoliths"],
    icon: ServerIcon,
  },
  {
    n: "02",
    t: "Full-Stack Web Apps",
    d: "Polished interfaces in React, Angular, Blazor WebAssembly and Flutter — built with TypeScript on solid backend foundations.",
    tags: ["React", "Angular", "Blazor WASM", "Flutter", "TypeScript"],
    icon: LayersIcon,
  },
  {
    n: "03",
    t: "Cloud & DevOps",
    d: "Containerized deployments on Azure (App Service, Functions, SQL) and AWS. Docker, CI/CD pipelines via GitHub Actions and Azure DevOps.",
    tags: ["Azure", "AWS", "Docker", "CI/CD", "Functions"],
    icon: CloudIcon,
  },
  {
    n: "04",
    t: "SaaS Products",
    d: "Multi-tenant architecture, billing, RBAC, i18n and multi-language support — the unglamorous plumbing that makes a SaaS actually shippable.",
    tags: ["Multi-tenant", "Billing", "RBAC", "i18n"],
    icon: SaasIcon,
  },
  {
    n: "05",
    t: "API Design",
    d: "RESTful APIs, RabbitMQ message bus, Redis caching, and Entity Framework Core. Contracts that survive scale and version-bumps.",
    tags: ["REST", "RabbitMQ", "Redis", "EF Core"],
    icon: ApiIcon,
  },
];

const DEAD_ZONE = 120; // px of vertical scroll pause before/after cards move

export default function Build() {
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 900);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Set the outer wrapper height = viewport + horizontal overflow
  // This creates exactly enough vertical scroll to "pay for" the horizontal travel.
  useEffect(() => {
    if (isMobile) return;
    const outer = outerRef.current;
    const track = trackRef.current;
    if (!outer || !track) return;

    const getOverflow = () => {
      // Calculate total track width manually from cards
      const cardEls = track.querySelectorAll(".build-card");
      if (cardEls.length === 0) return 0;
      const gap = 24;
      const firstCard = cardEls[0] as HTMLElement;
      const lastCard = cardEls[cardEls.length - 1] as HTMLElement;
      // Total width = from left edge of first card to right edge of last card
      const totalWidth = lastCard.offsetLeft + lastCard.offsetWidth - firstCard.offsetLeft;
      // Add right padding
      const padRight = parseFloat(getComputedStyle(track).paddingRight) || 0;
      const fullWidth = totalWidth + padRight;
      // Visible width = clip container
      const visibleWidth = track.parentElement?.clientWidth || window.innerWidth;
      return Math.max(0, fullWidth - visibleWidth);
    };

    const setHeight = () => {
      const overflow = getOverflow();
      outer.style.height = `${window.innerHeight + DEAD_ZONE + overflow + DEAD_ZONE}px`;
    };

    // Delay to ensure fonts loaded and layout settled
    setHeight();
    const raf1 = requestAnimationFrame(setHeight);
    const timeout = setTimeout(setHeight, 500);
    window.addEventListener("resize", setHeight);
    return () => {
      window.removeEventListener("resize", setHeight);
      cancelAnimationFrame(raf1);
      clearTimeout(timeout);
    };
  }, [isMobile]);

  // Scroll-linked translateX on desktop
  useEffect(() => {
    if (isMobile) return;
    const outer = outerRef.current;
    const track = trackRef.current;
    if (!outer || !track) return;

    let raf: number;

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = outer.getBoundingClientRect();

        // Calculate overflow from actual card positions
        const cardEls = track.querySelectorAll(".build-card");
        if (cardEls.length === 0) return;
        const firstCard = cardEls[0] as HTMLElement;
        const lastCard = cardEls[cardEls.length - 1] as HTMLElement;
        const totalWidth = lastCard.offsetLeft + lastCard.offsetWidth - firstCard.offsetLeft;
        const padRight = parseFloat(getComputedStyle(track).paddingRight) || 0;
        const visibleWidth = track.parentElement?.clientWidth || window.innerWidth;
        const overflow = Math.max(0, totalWidth + padRight - visibleWidth);

        if (overflow <= 0) return;

        // How far we've scrolled past the top of .build-outer
        const scrolled = Math.max(0, -rect.top);

        // First DEAD_ZONE px: section is pinned but cards don't move yet
        // Then cards travel for `overflow` px of scroll
        // Then another DEAD_ZONE px pause before releasing
        const cardScrolled = Math.max(0, scrolled - DEAD_ZONE);
        const pct = Math.min(1, cardScrolled / overflow);

        const tx = pct * overflow;
        track.style.transform = `translate3d(-${tx}px, 0, 0)`;

        setProgress(pct);

        // Active card
        const cardEl = track.querySelector(".build-card") as HTMLElement;
        if (cardEl) {
          const cardW = cardEl.offsetWidth + 24;
          const idx = Math.round(tx / cardW);
          setActiveIdx(Math.min(idx, cards.length - 1));
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [isMobile]);

  // Mobile: track scroll for dots
  useEffect(() => {
    if (!isMobile) return;
    const track = trackRef.current;
    if (!track) return;
    // Clear desktop transform
    track.style.transform = "";

    const onScroll = () => {
      const max = track.scrollWidth - track.clientWidth;
      if (max <= 0) return;
      const pct = track.scrollLeft / max;
      setProgress(pct);
      const cardEl = track.querySelector(".build-card") as HTMLElement;
      if (cardEl) {
        const cardW = cardEl.offsetWidth + 24;
        const idx = Math.round(track.scrollLeft / cardW);
        setActiveIdx(Math.min(idx, cards.length - 1));
      }
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, [isMobile]);

  // Click dot → scroll to card
  const scrollToIdx = (idx: number) => {
    if (isMobile) {
      const track = trackRef.current;
      if (!track) return;
      const cardEl = track.querySelector(".build-card") as HTMLElement;
      if (!cardEl) return;
      track.scrollTo({
        left: idx * (cardEl.offsetWidth + 24),
        behavior: "smooth",
      });
    } else {
      // On desktop: scroll the page to the right position
      const outer = outerRef.current;
      if (!outer) return;
      const scrollRange = outer.clientHeight - window.innerHeight;
      const targetPct = idx / (cards.length - 1);
      const targetY = outer.offsetTop + targetPct * scrollRange;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  return (
    <div className="build-outer" ref={outerRef}>
      <div className="build-pinned">
        <section className="build">
          <div className="build-head reveal">
            <div>
              <div className="section-label">What I Build · 003</div>
              <h2>
                Five <em>disciplines</em>,
                <br />
                one engineer.
              </h2>
            </div>
          </div>
          <div className="build-track-clip">
            <div className="build-track" ref={trackRef}>
              {cards.map((c) => {
                const Icon = c.icon;
                return (
                  <article key={c.n} className="build-card reveal">
                    <div className="num">
                      <span>— {c.n} / 05</span>
                      <span className="ico">
                        <Icon />
                      </span>
                    </div>
                    <div>
                      <h3 className="title">{c.t}</h3>
                      <p className="desc">{c.d}</p>
                      <div className="tags">
                        {c.tags.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
          <div className="build-footer">
            <div className="build-progress-bar">
              <div
                className="build-progress-fill"
                style={{ transform: `scaleX(${progress})` }}
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

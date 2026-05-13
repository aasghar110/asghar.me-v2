"use client";

import { useEffect } from "react";

export function useReveal(): void {
  useEffect(() => {
    const collect = () => document.querySelectorAll(".reveal:not(.is-in)");

    // 1) Immediately reveal anything already in viewport on mount
    const revealInView = () => {
      collect().forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.95 && r.bottom > 0) {
          el.classList.add("is-in");
        }
      });
    };
    requestAnimationFrame(revealInView);

    // 2) Use IO for elements that scroll into view later
    let io: IntersectionObserver | undefined;
    try {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("is-in");
              io!.unobserve(e.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
      );
      collect().forEach((el) => io!.observe(el));
    } catch (_) {
      /* fall back to scroll listener below */
    }

    // 3) Scroll fallback in case IO is unreliable
    const onScroll = () => revealInView();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // 4) Safety net: after 1.2s, force-reveal anything still hidden
    const safety = setTimeout(() => {
      collect().forEach((el) => el.classList.add("is-in"));
    }, 1200);

    // Re-scan periodically for dynamic .reveal nodes (curtain removal, etc)
    const rescan = setInterval(() => {
      if (io) collect().forEach((el) => io!.observe(el));
      revealInView();
    }, 800);

    return () => {
      if (io) io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      clearTimeout(safety);
      clearInterval(rescan);
    };
  }, []);
}

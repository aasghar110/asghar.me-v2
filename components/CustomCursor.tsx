"use client";

import { useRef, useEffect } from "react";

export default function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let x = 0,
      y = 0,
      tx = 0,
      ty = 0;
    let raf: number;

    const move = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    const tick = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      el.style.transform = `translate(${x}px, ${y}px) translate(-50%,-50%)`;
      raf = requestAnimationFrame(tick);
    };

    const over = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest(
        "a, button, .build-card, .channel, .project-cta, .send-btn, .to-top, .nav-links a, .tech-chip"
      );
      if (t) el.classList.add("is-hover");
      else el.classList.remove("is-hover");

      if ((e.target as HTMLElement).matches("input, textarea"))
        el.classList.add("is-text");
      else el.classList.remove("is-text");
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, []);

  return <div ref={ref} className="cursor" />;
}

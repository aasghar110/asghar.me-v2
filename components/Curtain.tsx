"use client";

import { useState, useEffect } from "react";

export default function Curtain() {
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setLeaving(true), 80);
    const t2 = setTimeout(() => setGone(true), 1800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (gone) return null;

  const line1 = "ALI".split("");
  const line2 = "ASGHAR".split("");

  return (
    <div className={`curtain ${leaving ? "is-leaving" : ""}`}>
      <div className="curtain-name">
        <span className="curtain-line">
          {line1.map((c, i) => (
            <span
              key={i}
              style={{ animationDelay: `${0.05 + i * 0.05}s` }}
            >
              {c}
            </span>
          ))}
          <span className="dot" style={{ animationDelay: `${0.05 + line1.length * 0.05}s` }}>
            ·
          </span>
        </span>
        <span className="curtain-line">
          {line2.map((c, i) => (
            <span
              key={i}
              style={{ animationDelay: `${0.05 + (line1.length + 1 + i) * 0.05}s` }}
            >
              {c}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}

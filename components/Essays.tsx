"use client";

import { useState } from "react";
import type { Content } from "@/data/content";

export default function Essays({ essays, label }: { essays: Content["essays"]; label: string }) {
  const [active, setActive] = useState(0);
  const current = essays[active];

  return (
    <div className="essays">
      <div className="essay-list" role="tablist" aria-label={label}>
        {essays.map((e, i) => (
          <button
            key={e.key}
            role="tab"
            id={`tab-${e.key}`}
            aria-selected={i === active}
            aria-controls="essay-panel"
            className="essay-tab"
            onClick={() => setActive(i)}
          >
            <span className="essay-tab-name">{e.tab}</span>
            <span className="essay-tab-title">{e.title}</span>
          </button>
        ))}
      </div>

      <div
        className={`essay-panel tone-${current.tone}`}
        role="tabpanel"
        id="essay-panel"
        aria-labelledby={`tab-${current.key}`}
        key={current.key}
      >
        <div className="essay-stat">
          <strong>{current.stat}</strong>
          <span>{current.statNote}</span>
        </div>
        <p className="essay-body">{current.body}</p>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import type { Content } from "@/data/content";
import { onTabListKeyDown } from "@/components/tabs";

export default function Essays({ essays, label }: { essays: Content["essays"]; label: string }) {
  const [active, setActive] = useState(0);

  return (
    <div className="essays">
      <div
        className="essay-list"
        role="tablist"
        aria-label={label}
        aria-orientation="vertical"
        onKeyDown={(e) => onTabListKeyDown(e, active, essays.length, setActive)}
      >
        {essays.map((e, i) => (
          <button
            key={e.key}
            role="tab"
            id={`tab-${e.key}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            aria-controls={`panel-${e.key}`}
            className="essay-tab"
            onClick={() => setActive(i)}
          >
            <span className="essay-tab-name">{e.tab}</span>
            <span className="essay-tab-title">{e.title}</span>
          </button>
        ))}
      </div>

      {/* 모든 패널을 한 칸에 겹쳐 두어, 탭을 바꿔도 가장 긴 글의 높이가 유지되고 아래 섹션이 움직이지 않습니다 */}
      <div className="essay-panels">
        {essays.map((e, i) => (
          <div
            key={e.key}
            className={`essay-panel tone-${e.tone}`}
            role="tabpanel"
            id={`panel-${e.key}`}
            aria-labelledby={`tab-${e.key}`}
            tabIndex={0}
            data-active={i === active || undefined}
          >
            <div className="essay-stat">
              <strong>{e.stat}</strong>
              <span>{e.statNote}</span>
            </div>
            <p className="essay-body">{e.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

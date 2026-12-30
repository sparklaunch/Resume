"use client";

import {useState} from "react";
import type {Content} from "@/data/content";
import {onTabListKeyDown} from "@/components/tabs";

export default function Essays({essays, label}: { essays: Content["essays"]; label: string }) {
    const [active, setActive] = useState(0);
    return (
        <div className="essays">
            <div
                className="essay-list"
                role="tablist"
                aria-label={label}
                aria-orientation="vertical"
                onKeyDown={(event) => onTabListKeyDown(event, active, essays.length, setActive)}
            >
                {essays.map((essay, index) => (
                    <button
                        key={essay.key}
                        role="tab"
                        id={`tab-${essay.key}`}
                        aria-selected={index === active}
                        tabIndex={index === active ? 0 : -1}
                        aria-controls={`panel-${essay.key}`}
                        className="essay-tab"
                        onClick={() => setActive(index)}
                    >
                        <span className="essay-tab-name">{essay.tab}</span>
                        <span className="essay-tab-title">{essay.title}</span>
                    </button>
                ))}
            </div>

            {/* 모든 패널을 한 칸에 겹쳐 두어, 탭을 바꿔도 가장 긴 글의 높이가 유지되고 아래 섹션이 움직이지 않습니다 */}
            <div className="essay-panels">
                {essays.map((essay, index) => (
                    <div
                        key={essay.key}
                        className={`essay-panel tone-${essay.tone}`}
                        role="tabpanel"
                        id={`panel-${essay.key}`}
                        aria-labelledby={`tab-${essay.key}`}
                        tabIndex={0}
                        data-active={index === active || undefined}
                    >
                        <div className="essay-stat">
                            <strong>{essay.stat}</strong>
                            <span>{essay.statNote}</span>
                        </div>
                        <p className="essay-body">{essay.body}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

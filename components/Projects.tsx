"use client";

import { useState } from "react";
import { projects } from "@/data/resume";

type Project = (typeof projects)[number];

function ProjectBlock({ p, flip }: { p: Project; flip: boolean }) {
  const [active, setActive] = useState(0);
  const shot = p.shots[active];

  return (
    <article className={`project${flip ? " project-flip" : ""}`} id={`project-${p.slug}`}>
      <div className="project-text">
        <p className="project-kind">
          <span className={`project-dot tone-${p.tone}`} aria-hidden />
          {p.kind}
        </p>
        <h3 className="project-name">
          {p.name}
          <span>{p.nameKo}</span>
        </h3>
        <p className="project-period">{p.period}</p>
        <p className="project-summary">{p.summary}</p>
        <p className="project-role">{p.contribution}</p>
        <ul className="project-points">
          {p.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <ul className="project-stack" aria-label="사용 기술">
          {p.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <a className="btn btn-light btn-sm" href={p.github} target="_blank" rel="noreferrer">
          GitHub 저장소 보기
        </a>
      </div>

      <div className={`project-media tone-${p.tone}`}>
        <figure className="browser">
          <div className="browser-bar" aria-hidden>
            <span />
            <span />
            <span />
          </div>
          <img src={shot.src} alt={`${p.name} ${shot.caption} 화면`} width={1280} height={800} />
        </figure>
        <div className="shot-tabs" role="tablist" aria-label={`${p.name} 화면 고르기`}>
          {p.shots.map((s, i) => (
            <button
              key={s.src}
              role="tab"
              aria-selected={i === active}
              className="shot-tab"
              onClick={() => setActive(i)}
            >
              <img src={s.src} alt="" width={160} height={100} />
              <span>{s.caption}</span>
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <div className="projects">
      {projects.map((p, i) => (
        <ProjectBlock key={p.slug} p={p} flip={i % 2 === 1} />
      ))}
    </div>
  );
}

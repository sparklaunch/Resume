"use client";

import { useState } from "react";
import type { Content } from "@/data/content";
import { onTabListKeyDown } from "@/components/tabs";

type Project = Content["projects"][number];
type Ui = Content["ui"];

function ProjectBlock({ p, flip, ui }: { p: Project; flip: boolean; ui: Ui }) {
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
        <ul className="project-stack" aria-label={ui.projectStackLabel}>
          {p.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <a className="btn btn-light btn-sm" href={p.github} target="_blank" rel="noreferrer">
          {ui.projectGithub}
        </a>
      </div>

      <div className={`project-media tone-${p.tone}`}>
        <figure
          className="browser"
          role="tabpanel"
          id={`shots-${p.slug}`}
          aria-labelledby={`shot-${p.slug}-${active}`}
          tabIndex={0}
        >
          <div className="browser-bar" aria-hidden>
            <span />
            <span />
            <span />
          </div>
          <img src={shot.src} alt={`${p.name} ${shot.caption} ${ui.projectShotAlt}`} width={1280} height={800} loading="lazy" />
        </figure>
        <div
          className="shot-tabs"
          role="tablist"
          aria-label={`${p.name}: ${ui.projectShotsLabel}`}
          onKeyDown={(e) => onTabListKeyDown(e, active, p.shots.length, setActive)}
        >
          {p.shots.map((s, i) => (
            <button
              key={s.src}
              role="tab"
              id={`shot-${p.slug}-${i}`}
              aria-selected={i === active}
              aria-controls={`shots-${p.slug}`}
              tabIndex={i === active ? 0 : -1}
              className="shot-tab"
              onClick={() => setActive(i)}
            >
              <img src={s.src} alt="" width={160} height={100} loading="lazy" />
              <span>{s.caption}</span>
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Projects({ projects, ui }: { projects: Content["projects"]; ui: Ui }) {
  return (
    <div className="projects">
      {projects.map((p, i) => (
        <ProjectBlock key={p.slug} p={p} flip={i % 2 === 1} ui={ui} />
      ))}
    </div>
  );
}

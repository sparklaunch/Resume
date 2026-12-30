"use client";

import {useState} from "react";
import type {Content} from "@/data/content";
import {onTabListKeyDown} from "@/components/tabs";

type Project = Content["projects"][number];
type InterfaceText = Content["interfaceText"];

function ProjectBlock({project, flip, interfaceText}: {
    project: Project;
    flip: boolean;
    interfaceText: InterfaceText
}) {
    const [active, setActive] = useState(0);
    const screenshot = project.screenshots[active];

    return (
        <article className={`project${flip ? " project-flip" : ""}`} id={`project-${project.slug}`}>
            <div className="project-text">
                <p className="project-kind">
                    <span className={`project-dot tone-${project.tone}`} aria-hidden/>
                    {project.kind}
                </p>
                <h3 className="project-name">
                    {project.name}
                    <span>{project.subtitle}</span>
                </h3>
                <p className="project-period">{project.period}</p>
                <p className="project-summary">{project.summary}</p>
                <p className="project-role">{project.contribution}</p>
                <ul className="project-points">
                    {project.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                    ))}
                </ul>
                <ul className="project-stack" aria-label={interfaceText.projectStackLabel}>
                    {project.stack.map((technology) => (
                        <li key={technology}>{technology}</li>
                    ))}
                </ul>
                <a className="button button-light button-small" href={project.github} target="_blank" rel="noreferrer"
                   aria-label={`${project.name} ${interfaceText.projectGithub}`}>
                    {interfaceText.projectGithub}
                </a>
            </div>

            <div className={`project-media tone-${project.tone}`}>
                <figure
                    className="browser"
                    role="tabpanel"
                    id={`screenshots-${project.slug}`}
                    aria-labelledby={`screenshot-${project.slug}-${active}`}
                    tabIndex={0}
                >
                    <div className="browser-bar" aria-hidden>
                        <span/>
                        <span/>
                        <span/>
                    </div>
                    <img src={screenshot.src}
                         alt={`${project.name} ${screenshot.caption} ${interfaceText.projectScreenshotAlt}`}
                         width={1280} height={800} loading="lazy"/>
                </figure>
                <div
                    className="screenshot-tabs"
                    role="tablist"
                    aria-label={`${project.name}: ${interfaceText.projectScreenshotsLabel}`}
                    onKeyDown={(event) => onTabListKeyDown(event, active, project.screenshots.length, setActive)}
                >
                    {project.screenshots.map((item, index) => (
                        <button
                            key={item.src}
                            role="tab"
                            id={`screenshot-${project.slug}-${index}`}
                            aria-selected={index === active}
                            aria-controls={`screenshots-${project.slug}`}
                            tabIndex={index === active ? 0 : -1}
                            className="screenshot-tab"
                            onClick={() => setActive(index)}
                        >
                            <img src={item.src} alt="" width={160} height={100} loading="lazy"/>
                            <span>{item.caption}</span>
                        </button>
                    ))}
                </div>
            </div>
        </article>
    );
}

export default function Projects({projects, interfaceText}: {
    projects: Content["projects"];
    interfaceText: InterfaceText
}) {
    return (
        <div className="projects">
            {projects.map((project, index) => (
                <ProjectBlock key={project.slug} project={project} flip={index % 2 === 1}
                              interfaceText={interfaceText}/>
            ))}
        </div>
    );
}

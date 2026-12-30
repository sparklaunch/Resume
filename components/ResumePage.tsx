import CardFan from "@/components/CardFan";
import Essays from "@/components/Essays";
import LanguageSwitch from "@/components/LanguageSwitch";
import NavigationMenu from "@/components/NavigationMenu";
import Projects from "@/components/Projects";
import {getContent, type Language} from "@/data/content";

// 한국어(/)와 영어(/en) 페이지가 함께 쓰는 본문. 글은 data/resume.ts, data/resume.en.ts에 있습니다.
export default function ResumePage({language}: { language: Language }) {
    const content = getContent(language);
    const {profile, interfaceText} = content;
    return (
        <>
            <a className="skip-link" href="#top">
                {interfaceText.skipLabel}
            </a>
            <header className="navigation-wrap">
                <nav className="navigation" aria-label={interfaceText.menuLabel}>
                    <a href="#top" className="navigation-logo">
                        <span className="navigation-mark" aria-hidden/>
                        {profile.name}
                    </a>
                    <ul className="navigation-links">
                        {interfaceText.navigation.map((item) => (
                            <li key={item.href}>
                                <a href={item.href}>{item.label}</a>
                            </li>
                        ))}
                    </ul>
                    <NavigationMenu current={language} interfaceText={interfaceText}/>
                    <LanguageSwitch current={language} label={interfaceText.languageLabel}/>
                    <a className="button button-dark button-small navigation-call-to-action"
                       href={`mailto:${profile.email}`}>
                        {interfaceText.contact}
                    </a>
                </nav>
            </header>

            <main id="top" tabIndex={-1}>
                {/* 히어로 */}
                <section className="hero">
                    <div className="hero-sky" aria-hidden/>
                    <CardFan content={content}/>
                    <div className="contact-bar">
                        <p className="contact-label">{interfaceText.contactLabel}</p>
                        <div className="contact-row">
                            <span className="chip">{profile.role}</span>
                            <span className="chip">{profile.location}</span>
                            <span className="chip">{interfaceText.experienceChip}</span>
                            <a className="button button-dark button-small contact-call-to-action"
                               href={`mailto:${profile.email}`}>
                                {profile.email}
                            </a>
                        </div>
                    </div>
                    <h1 className="hero-title">{profile.headline}</h1>
                    <p className="hero-intro">{profile.intro}</p>
                </section>

                {/* 프로젝트 */}
                <section className="section section-wide" id="projects">
                    <div className="section-head">
                        <h2>{interfaceText.projectsTitle}</h2>
                        <p>{interfaceText.projectsLead}</p>
                    </div>
                    <Projects projects={content.projects} interfaceText={interfaceText}/>
                </section>

                {/* 경력 */}
                <section className="section" id="career">
                    <div className="section-head">
                        <h2>{interfaceText.careerTitle}</h2>
                        <p>{interfaceText.careerLead}</p>
                    </div>
                    <ol className="career-grid">
                        {content.careers.map((job) => (
                            <li className="career-card" key={job.company}>
                                <div className="career-visual">
                                    <span className="career-period">{job.period}</span>
                                    <div className="career-chips">
                                        {[...job.stack, ...job.tags].map((tag) => (
                                            <span className="chip chip-soft" key={tag}>
                        {tag}
                      </span>
                                        ))}
                                    </div>
                                </div>
                                <h3>{job.company}</h3>
                                <p className="career-meta">
                                    {job.team} · {job.length}
                                </p>
                                <p>{job.summary}</p>
                            </li>
                        ))}
                    </ol>
                </section>

                {/* 기술 */}
                <section className="section" id="skills">
                    <div className="section-head">
                        <h2>{interfaceText.skillsTitle}</h2>
                        <p>{interfaceText.skillsLead}</p>
                    </div>
                    <div className="skill-grid">
                        {content.skills.map((skill, index) => (
                            <div className={`skill-card skill-${index}`} key={skill.group}>
                                <div className="skill-head">
                                    <h3>{skill.group}</h3>
                                    <p>{skill.note}</p>
                                </div>
                                <ul className="skill-items">
                                    {skill.items.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 가치 문장 */}
                <section className="quote">
                    <div className="quote-figure">
                        <img
                            src="/profile-seated.webp"
                            alt={interfaceText.seatedAlt}
                            width={423}
                            height={838}
                            loading="lazy"
                        />
                    </div>
                    <div className="quote-body">
                        <p className="quote-text">{interfaceText.quote}</p>
                        <ul className="quote-values">
                            {content.values.map((value, index) => (
                                <li key={value} style={{"--index": index} as React.CSSProperties}>
                                    {value}
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* 자기소개서 */}
                <section className="section" id="story">
                    <div className="section-head section-head-split">
                        <h2>
                            {interfaceText.storyTitle[0]}
                            <br/>
                            {interfaceText.storyTitle[1]}
                        </h2>
                        <p>{interfaceText.storyLead}</p>
                    </div>
                    <Essays essays={content.essays} label={interfaceText.storyTabsLabel}/>
                </section>

                {/* 교육 */}
                <section className="dark" id="education">
                    <div className="dark-inner">
                        <div className="section-head section-head-split">
                            <h2>
                                {interfaceText.educationTitle[0]}
                                <br/>
                                {interfaceText.educationTitle[1]}
                            </h2>
                            <p>{interfaceText.educationLead}</p>
                        </div>
                        <ol className="education-list">
                            {content.education.map((entry) => (
                                <li className={`education-item${entry.current ? " education-current" : ""}`}
                                    key={entry.title}>
                                    <span className="education-period">{entry.period}</span>
                                    <div className="education-body">
                                        <h3>
                                            {entry.title}
                                            {entry.current && <span
                                                className="education-badge">{interfaceText.educationCurrent}</span>}
                                        </h3>
                                        <p className="education-organization">{entry.organization}</p>
                                        <p className="education-description">{entry.description}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                {/* 자격증 */}
                <section className="section" id="certificates">
                    <div className="section-head">
                        <h2>{interfaceText.certificateTitle}</h2>
                        <p>{interfaceText.certificateLead}</p>
                    </div>
                    <div className="certificate-grid">
                        <article className="certificate-award">
                            <span className="certificate-date">{content.award.date}</span>
                            <h3>{content.award.name}</h3>
                            <p className="certificate-issuer">{content.award.issuer}</p>
                            <p>{content.award.description}</p>
                        </article>
                        {content.certificates.map((certificate) => (
                            <article className="certificate-card" key={certificate.name}>
                                <span className="certificate-date">{certificate.date}</span>
                                <h3>{certificate.name}</h3>
                                <p className="certificate-issuer">{certificate.issuer}</p>
                            </article>
                        ))}
                    </div>
                </section>

                {/* 근무 조건 */}
                <section className="section section-narrow" id="questions">
                    <div className="section-head">
                        <h2>{interfaceText.questionsTitle}</h2>
                        <p>{interfaceText.questionsLead}</p>
                    </div>
                    <div className="questions-stack">
                        <div className="questions">
                            {content.questions.map((item, index) => (
                                <details key={item.question} name="questions" open={index === 0}>
                                    <summary>{item.question}</summary>
                                    <p>{item.answer}</p>
                                </details>
                            ))}
                        </div>
                        {/* 보이지 않는 복사본: 닫힌 목록 + 모든 답을 한 칸에 겹친 것. 가장 긴 답을 펼친 높이를 확보해 아래 섹션이 움직이지 않게 합니다. */}
                        <div className="questions questions-ghost" aria-hidden>
                            {content.questions.map((item, index) => (
                                <details key={item.question} open={index === 0}>
                                    <summary>{item.question}</summary>
                                    {index === 0 && (
                                        <div className="questions-answers">
                                            {content.questions.map((other) => (
                                                <p key={other.question}>{other.answer}</p>
                                            ))}
                                        </div>
                                    )}
                                </details>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 마무리 */}
                <section className="call-to-action">
                    <h2>{interfaceText.callToActionTitle}</h2>
                    <p>{interfaceText.callToActionLead}</p>
                    <div className="call-to-action-row">
                        <a className="button button-dark" href={`mailto:${profile.email}`}>
                            {interfaceText.callToActionMail}
                        </a>
                        <a className="button button-light" href={profile.github} target="_blank" rel="noreferrer">
                            {interfaceText.callToActionGithub}
                        </a>
                    </div>
                    <CardFan content={content} small/>
                </section>
            </main>

            <footer className="footer">
                <div className="footer-card">
                    <div className="footer-brand">
                        <p className="navigation-logo">
                            <span className="navigation-mark" aria-hidden/>
                            {profile.name}
                        </p>
                        <p>{profile.role} · {profile.location}</p>
                    </div>
                    <div className="footer-column">
                        <h3>{interfaceText.footerLinks}</h3>
                        <ul>
                            {interfaceText.navigation.map((item) => (
                                <li key={item.href}>
                                    <a href={item.href}>{item.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="footer-column">
                        <h3>{interfaceText.footerContact}</h3>
                        <ul>
                            <li>
                                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                            </li>
                            <li>
                                <a href={profile.github} target="_blank" rel="noreferrer">
                                    {profile.githubLabel}
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <p className="footer-note">{interfaceText.footerNote}</p>
            </footer>
        </>
    );
}
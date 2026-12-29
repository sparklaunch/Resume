import CardFan from "@/components/CardFan";
import Essays from "@/components/Essays";
import LangSwitch from "@/components/LangSwitch";
import NavMenu from "@/components/NavMenu";
import Projects from "@/components/Projects";
import { getContent, type Lang } from "@/data/content";

// 한국어(/)와 영어(/en) 페이지가 함께 쓰는 본문. 글은 data/resume.ts, data/resume.en.ts에 있습니다.
export default function ResumePage({ lang }: { lang: Lang }) {
  const c = getContent(lang);
  const { profile, ui } = c;

  return (
    <>
      <a className="skip-link" href="#top">
        {ui.skipLabel}
      </a>
      <header className="nav-wrap">
        <nav className="nav">
          <a href="#top" className="nav-logo">
            <span className="nav-mark" aria-hidden />
            {profile.name}
          </a>
          <ul className="nav-links">
            {ui.nav.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
          </ul>
          <NavMenu current={lang} ui={ui} />
          <LangSwitch current={lang} label={ui.langLabel} />
          <a className="btn btn-dark btn-sm nav-cta" href={`mailto:${profile.email}`}>
            {ui.contact}
          </a>
        </nav>
      </header>

      <main id="top">
        {/* 히어로 */}
        <section className="hero">
          <div className="hero-sky" aria-hidden />
          <CardFan c={c} />
          <div className="contact-bar">
            <p className="contact-label">{ui.contactLabel}</p>
            <div className="contact-row">
              <span className="chip">{profile.role}</span>
              <span className="chip">{profile.location}</span>
              <span className="chip">{ui.experienceChip}</span>
              <a className="btn btn-dark btn-sm contact-cta" href={`mailto:${profile.email}`}>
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
            <h2>{ui.projectsTitle}</h2>
            <p>{ui.projectsLead}</p>
          </div>
          <Projects projects={c.projects} ui={ui} />
        </section>

        {/* 경력 */}
        <section className="section" id="career">
          <div className="section-head">
            <h2>{ui.careerTitle}</h2>
            <p>{ui.careerLead}</p>
          </div>
          <ol className="career-grid">
            {c.careers.map((job) => (
              <li className="career-card" key={job.company}>
                <div className="career-visual">
                  <span className="career-period">{job.period}</span>
                  <div className="career-chips">
                    {[...job.stack, ...job.tags].map((t) => (
                      <span className="chip chip-soft" key={t}>
                        {t}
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
            <h2>{ui.skillsTitle}</h2>
            <p>{ui.skillsLead}</p>
          </div>
          <div className="skill-grid">
            {c.skills.map((s, i) => (
              <div className={`skill-card skill-${i}`} key={s.group}>
                <div className="skill-head">
                  <h3>{s.group}</h3>
                  <p>{s.note}</p>
                </div>
                <ul className="skill-items">
                  {s.items.map((it) => (
                    <li key={it}>{it}</li>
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
              alt={ui.seatedAlt}
              width={423}
              height={838}
              loading="lazy"
            />
          </div>
          <div className="quote-body">
            <p className="quote-text">{ui.quote}</p>
            <ul className="quote-values">
              {c.values.map((v, i) => (
                <li key={v} style={{ "--n": i } as React.CSSProperties}>
                  {v}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 자기소개서 */}
        <section className="section" id="story">
          <div className="section-head section-head-split">
            <h2>
              {ui.storyTitle[0]}
              <br />
              {ui.storyTitle[1]}
            </h2>
            <p>{ui.storyLead}</p>
          </div>
          <Essays essays={c.essays} label={ui.storyTabsLabel} />
        </section>

        {/* 교육 */}
        <section className="dark" id="education">
          <div className="dark-inner">
            <div className="section-head section-head-split">
              <h2>
                {ui.eduTitle[0]}
                <br />
                {ui.eduTitle[1]}
              </h2>
              <p>{ui.eduLead}</p>
            </div>
            <ol className="edu-list">
              {c.education.map((e) => (
                <li className={`edu-item${e.current ? " edu-current" : ""}`} key={e.title}>
                  <span className="edu-period">{e.period}</span>
                  <div className="edu-body">
                    <h3>
                      {e.title}
                      {e.current && <span className="edu-badge">{ui.eduCurrent}</span>}
                    </h3>
                    <p className="edu-org">{e.org}</p>
                    <p className="edu-desc">{e.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 자격증 */}
        <section className="section" id="certificates">
          <div className="section-head">
            <h2>{ui.certTitle}</h2>
            <p>{ui.certLead}</p>
          </div>
          <div className="cert-grid">
            <article className="cert-award">
              <span className="cert-date">{c.award.date}</span>
              <h3>{c.award.name}</h3>
              <p className="cert-issuer">{c.award.issuer}</p>
              <p>{c.award.desc}</p>
            </article>
            {c.certificates.map((cert) => (
              <article className="cert-card" key={cert.name}>
                <span className="cert-date">{cert.date}</span>
                <h3>{cert.name}</h3>
                <p className="cert-issuer">{cert.issuer}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 근무 조건 */}
        <section className="section section-narrow" id="faq">
          <div className="section-head">
            <h2>{ui.faqTitle}</h2>
            <p>{ui.faqLead}</p>
          </div>
          <div className="faq-stack">
            <div className="faq">
              {c.faqs.map((f, i) => (
                <details key={f.q} name="faq" open={i === 0}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
            {/* 보이지 않는 복사본: 닫힌 목록 + 모든 답을 한 칸에 겹친 것. 가장 긴 답을 펼친 높이를 확보해 아래 섹션이 움직이지 않게 합니다. */}
            <div className="faq faq-ghost" aria-hidden>
              {c.faqs.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>{f.q}</summary>
                  {i === 0 && (
                    <div className="faq-answers">
                      {c.faqs.map((x) => (
                        <p key={x.q}>{x.a}</p>
                      ))}
                    </div>
                  )}
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 마무리 */}
        <section className="cta">
          <h2>{ui.ctaTitle}</h2>
          <p>{ui.ctaLead}</p>
          <div className="cta-row">
            <a className="btn btn-dark" href={`mailto:${profile.email}`}>
              {ui.ctaMail}
            </a>
            <a className="btn btn-light" href={profile.github} target="_blank" rel="noreferrer">
              {ui.ctaGithub}
            </a>
          </div>
          <CardFan c={c} small />
        </section>
      </main>

      <footer className="footer">
        <div className="footer-card">
          <div className="footer-brand">
            <p className="nav-logo">
              <span className="nav-mark" aria-hidden />
              {profile.name}
            </p>
            <p>{profile.role} · {profile.location}</p>
          </div>
          <div className="footer-col">
            <h3>{ui.footerLinks}</h3>
            <ul>
              {ui.nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h3>{ui.footerContact}</h3>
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
        <p className="footer-note">{ui.footerNote}</p>
      </footer>
    </>
  );
}

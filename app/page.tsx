import CardFan from "@/components/CardFan";
import Essays from "@/components/Essays";
import Projects from "@/components/Projects";
import {
  award,
  careers,
  certificates,
  education,
  faqs,
  profile,
  skills,
  values,
} from "@/data/resume";

const nav = [
  { href: "#projects", label: "프로젝트" },
  { href: "#career", label: "경력" },
  { href: "#skills", label: "기술" },
  { href: "#story", label: "자기소개" },
  { href: "#education", label: "교육" },
  { href: "#certificates", label: "자격증" },
];

export default function Home() {
  return (
    <>
      <header className="nav-wrap">
        <nav className="nav">
          <a href="#top" className="nav-logo">
            <span className="nav-mark" aria-hidden />
            {profile.name}
          </a>
          <ul className="nav-links">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
          </ul>
          <a className="btn btn-dark btn-sm" href={`mailto:${profile.email}`}>
            연락하기
          </a>
        </nav>
      </header>

      <main id="top">
        {/* 히어로 */}
        <section className="hero">
          <div className="hero-sky" aria-hidden />
          <CardFan />
          <div className="contact-bar">
            <p className="contact-label">이메일로 이야기를 시작해 주세요</p>
            <div className="contact-row">
              <span className="chip">{profile.role}</span>
              <span className="chip">{profile.location}</span>
              <span className="chip">신입 · 경력 1년 8개월</span>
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
            <h2>만든 것들</h2>
            <p>개인 프로젝트 하나와 팀 프로젝트 둘. 아래 작은 화면을 누르면 크게 볼 수 있습니다.</p>
          </div>
          <Projects />
        </section>

        {/* 경력 */}
        <section className="section" id="career">
          <div className="section-head">
            <h2>일해 온 곳</h2>
            <p>총 1년 8개월. 원가관리에서 시작해 웹과 앱을 만드는 일로 옮겨 왔습니다.</p>
          </div>
          <ol className="career-grid">
            {careers.map((c) => (
              <li className="career-card" key={c.company}>
                <div className="career-visual">
                  <span className="career-period">{c.period}</span>
                  <div className="career-chips">
                    {[...c.stack, ...c.tags].map((t) => (
                      <span className="chip chip-soft" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <h3>{c.company}</h3>
                <p className="career-meta">
                  {c.team} · {c.length}
                </p>
                <p>{c.summary}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 기술 */}
        <section className="section" id="skills">
          <div className="section-head">
            <h2>다룰 수 있는 기술</h2>
            <p>실무와 교육 과정에서 직접 써 본 것들입니다.</p>
          </div>
          <div className="skill-grid">
            {skills.map((s, i) => (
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
            <span className="quote-card quote-card-a" aria-hidden />
            <span className="quote-card quote-card-b" aria-hidden />
            <img
              src="/profile-seated.webp"
              alt={`태블릿을 들고 의자에 앉아 있는 ${profile.name}`}
              width={423}
              height={838}
            />
          </div>
          <div className="quote-body">
            <p className="quote-text">
              개발은 하루아침에 결과가 나오지 않는 일이라서, 저는 오래 붙잡고 끝까지
              마치는 힘을 가장 믿습니다.
            </p>
            <ul className="quote-values">
              {values.map((v, i) => (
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
              경험으로 쓴
              <br />
              자기소개
            </h2>
            <p>항목을 누르면 전문을 읽을 수 있습니다.</p>
          </div>
          <Essays />
        </section>

        {/* 교육 */}
        <section className="dark" id="education">
          <div className="dark-inner">
            <div className="section-head section-head-split">
              <h2>
                멈추지 않고
                <br />
                배워 온 기록
              </h2>
              <p>디자인, 데이터, React, Flutter를 거쳐 지금은 AI Agent 풀스택 과정을 듣고 있습니다.</p>
            </div>
            <ol className="edu-list">
              {education.map((e) => (
                <li className={`edu-item${e.current ? " edu-current" : ""}`} key={e.title}>
                  <span className="edu-period">{e.period}</span>
                  <div className="edu-body">
                    <h3>
                      {e.title}
                      {e.current && <span className="edu-badge">수강 중</span>}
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
            <h2>자격증과 수상</h2>
            <p>자격증 9개, 수상 1회.</p>
          </div>
          <div className="cert-grid">
            <article className="cert-award">
              <span className="cert-date">{award.date}</span>
              <h3>{award.name}</h3>
              <p className="cert-issuer">{award.issuer}</p>
              <p>{award.desc}</p>
            </article>
            {certificates.map((c) => (
              <article className="cert-card" key={c.name}>
                <span className="cert-date">{c.date}</span>
                <h3>{c.name}</h3>
                <p className="cert-issuer">{c.issuer}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 근무 조건 */}
        <section className="section section-narrow" id="faq">
          <div className="section-head">
            <h2>함께 일하기 전에 궁금한 것</h2>
            <p>희망 근무 조건을 질문과 답으로 정리했습니다.</p>
          </div>
          <div className="faq">
            {faqs.map((f, i) => (
              <details key={f.q} name="faq" open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* 마무리 */}
        <section className="cta">
          <h2>함께 만들 일을 이야기해 주세요</h2>
          <p>메일을 주시면 바로 답장드리겠습니다.</p>
          <div className="cta-row">
            <a className="btn btn-dark" href={`mailto:${profile.email}`}>
              메일 보내기
            </a>
            <a className="btn btn-light" href={profile.github} target="_blank" rel="noreferrer">
              GitHub 보기
            </a>
          </div>
          <CardFan small />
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
            <h3>바로가기</h3>
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h3>연락처</h3>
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
        <p className="footer-note">2026년 12월 기준 이력입니다.</p>
      </footer>
    </>
  );
}

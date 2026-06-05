/* ============ Sections ============ */
import { useState, useEffect, useRef } from "react";
import { Icon } from "./Icon.jsx";
import { PORTFOLIO } from "./data.js";
import { OrbitalProjects } from "./Orbital.jsx";

// reveal-on-scroll — uses Web Animations API so re-renders can't restart it
export function useInView(threshold = 0.88, onShow) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  const done = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || done.current) return;
    let raf;
    const fire = () => {
      done.current = true;
      setShown(true);
      if (onShow) onShow(el);
    };
    const check = () => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * threshold && r.bottom > -40) { fire(); return true; }
      return false;
    };
    const onScroll = () => { if (check()) cleanup(); };
    const cleanup = () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
    if (check()) return cleanup;
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    raf = requestAnimationFrame(() => { if (check()) cleanup(); });
    return cleanup;
  }, []);
  return [ref, shown];
}

export function Reveal({ children, delay = 0, className = "" }) {
  const animate = (el) => {
    el.animate(
      [{ opacity: 0, transform: "translateY(26px)" }, { opacity: 1, transform: "none" }],
      { duration: 780, delay, easing: "cubic-bezier(0.22,1,0.36,1)", fill: "both" }
    );
  };
  const [ref] = useInView(0.94, animate);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function SecHead({ eyebrow, title, sub }) {
  return (
    <Reveal>
      <div className="eyebrow">{eyebrow}</div>
      <h2 className="sec-title">{title}</h2>
      {sub && <p className="sec-sub">{sub}</p>}
    </Reveal>
  );
}

/* ---------- About ---------- */
export function About({ lang, t }) {
  const a = t.about;
  return (
    <section id="about">
      <div className="container">
        <div className="about-grid">
          <Reveal>
            <div className="photo-frame">
              <img src="/assets/breno.jpeg" alt="Breno Amorim" />
              <div className="photo-tag mono">{a.tag}</div>
            </div>
          </Reveal>
          <div className="about-body">
            <div className="eyebrow">{a.eyebrow}</div>
            <Reveal delay={60}><h2 className="sec-title" style={{ fontSize: "clamp(28px,4vw,42px)", marginBottom: 28 }}>{a.title}</h2></Reveal>
            <Reveal delay={120}><p dangerouslySetInnerHTML={{ __html: a.p1 }} /></Reveal>
            <Reveal delay={180}><p dangerouslySetInnerHTML={{ __html: a.p2 }} /></Reveal>
            <Reveal delay={240}><p dangerouslySetInnerHTML={{ __html: a.p3 }} /></Reveal>
            <Reveal delay={300}>
              <div className="about-chips">
                {a.chips.map((c) => <span className="chip" key={c}>{c}</span>)}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Projects ---------- */
export function Projects({ lang, t }) {
  return (
    <section id="projects">
      <div className="container">
        <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 30 }}>
          <div className="eyebrow">{t.projects.eyebrow}</div>
          <Reveal><h2 className="sec-title">{t.projects.title}</h2></Reveal>
          <Reveal delay={80}><p className="sec-sub" style={{ textAlign: "center" }}>{t.projects.sub}</p></Reveal>
        </div>
        <OrbitalProjects lang={lang} t={t} />
      </div>
    </section>
  );
}

/* ---------- Experience ---------- */
export function Experience({ lang, t }) {
  const exp = PORTFOLIO.experience;
  return (
    <section id="experience">
      <div className="container">
        <SecHead eyebrow={t.experience.eyebrow} title={t.experience.title} />
        <div style={{ marginTop: 40 }}>
          {exp.map((e, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className="exp-item">
                <div className="exp-when">
                  {e.when[lang]}
                  <span className="where">{e.where[lang]}</span>
                </div>
                <div>
                  <div className="exp-role">{lang === "pt" ? e.role : e.roleEn}</div>
                  <div className="exp-meta">{e.company}</div>
                  <ul className="exp-list">
                    {e.bullets[lang].map((b, j) => <li key={j}>{b}</li>)}
                  </ul>
                  <div className="exp-tech">
                    {e.tech.map((tt) => <span className="chip" key={tt}>{tt}</span>)}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Skills ---------- */
export function Skills({ lang, t }) {
  const skills = PORTFOLIO.skills;
  return (
    <section id="skills">
      <div className="container">
        <SecHead eyebrow={t.skills.eyebrow} title={t.skills.title} />
        <div className="skills-grid" style={{ marginTop: 44 }}>
          {skills.map((s, i) => (
            <Reveal key={i} delay={(i % 2) * 80}>
              <div className="skill-cat">
                <h4><span className="sc-ico"><Icon name={s.icon} size={16} /></span>{s.title[lang]}</h4>
                <div className="skill-tags">
                  {s.items.map((it) => <span key={it}>{it}</span>)}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Education + Languages ---------- */
export function EducationLanguages({ lang, t }) {
  const edu = PORTFOLIO.education;
  const langs = PORTFOLIO.languages;
  const [ref, vis] = useInView(0.75);
  return (
    <section id="education">
      <div className="container">
        <SecHead eyebrow={t.education.eyebrow} title={t.education.title} />
        <div className="edu-lang" style={{ marginTop: 44 }}>
          <div>
            {edu.map((e, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="edu-item">
                  <div className={"edu-dot " + (e.status === "done" ? "done" : "")}></div>
                  <div>
                    <h4>{e.degree[lang]}</h4>
                    <div className="ei-meta">{e.school} · {e.when}</div>
                    <span className="ei-status">{e.status === "done" ? t.education.done : t.education.current}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="lang-card" ref={ref}>
              <h4 style={{ fontFamily: "JetBrains Mono", fontSize: 12.5, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 22 }}>{t.education.langTitle}</h4>
              {langs.map((l, i) => (
                <div className="lang-row" key={i}>
                  <div className="lr-top">
                    <span className="lr-name">{l.name[lang]}</span>
                    <span className="lr-lvl">{l.level[lang]}</span>
                  </div>
                  <div className="lang-bar"><i style={{ width: vis ? l.pct + "%" : 0, transitionDelay: i * 120 + "ms" }}></i></div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */
export function Contact({ lang, t }) {
  const m = PORTFOLIO.meta;
  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="eyebrow" style={{ justifyContent: "center" }}>{t.contact.eyebrow}</div>
        <Reveal><h2>{t.contact.title1} <span className="grad">{t.contact.title2}</span></h2></Reveal>
        <Reveal delay={80}><p>{t.contact.sub}</p></Reveal>
        <Reveal delay={140}>
          <div className="contact-links">
            <a href={"mailto:" + m.email}><Icon name="mail" size={17} /> {m.email}</a>
            <a href={m.github} target="_blank" rel="noreferrer"><Icon name="github" size={17} /> {m.githubUser}</a>
            <a href={m.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" size={17} /> {m.linkedinUser}</a>
            <a href={"https://wa.me/5581994956483"} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={17} /> {m.phone}</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

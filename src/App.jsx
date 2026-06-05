/* ============ App shell: nav, hero, wiring ============ */
import { useState, useEffect, useRef } from "react";
import { Icon } from "./Icon.jsx";
import { PORTFOLIO } from "./data.js";
import { Reveal, About, Projects, Experience, Skills, EducationLanguages, Contact } from "./sections.jsx";

/* ---------- Scroll progress + nav scroll state ---------- */
function useScroll() {
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("about");
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? (h.scrollTop / max) * 100 : 0);
      setScrolled(h.scrollTop > 40);
      // active section
      const ids = ["about", "projects", "experience", "skills", "education", "contact"];
      let cur = "about";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) cur = id;
      }
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return { progress, scrolled, active };
}

/* ---------- Nav ---------- */
function Nav({ lang, setLang, t }) {
  const { scrolled, active } = useScroll();
  const [open, setOpen] = useState(false);
  const links = [
    ["about", t.nav.about], ["projects", t.nav.projects], ["experience", t.nav.experience],
    ["skills", t.nav.skills], ["education", t.nav.education], ["contact", t.nav.contact],
  ];
  return (
    <nav className={"nav" + (scrolled ? " scrolled" : "") + (open ? " nav-mobile-open" : "")}>
      <a href="#top" className="nav-logo"><span className="dot"></span>Breno<span style={{ color: "var(--faint)" }}>.dev</span></a>
      <div className="nav-links">
        {links.map(([id, label]) => (
          <a key={id} href={"#" + id} className={active === id ? "active" : ""} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <div className="lang-toggle">
          <button className={lang === "pt" ? "on" : ""} onClick={() => setLang("pt")}>PT</button>
          <button className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>EN</button>
        </div>
      </div>
      <button className="nav-burger" onClick={() => setOpen(!open)}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
    </nav>
  );
}

/* ---------- Hero typewriter (isolated so it doesn't re-render the hero) ---------- */
function useTypewriter(words, lang) {
  const [text, setText] = useState("");
  const state = useRef({ wi: 0, ci: 0, del: false });
  useEffect(() => {
    state.current = { wi: 0, ci: 0, del: false };
    setText("");
    let timeout;
    const tick = () => {
      const s = state.current;
      const word = words[s.wi % words.length];
      if (!s.del) {
        s.ci++;
        setText(word.slice(0, s.ci));
        if (s.ci === word.length) { s.del = true; timeout = setTimeout(tick, 1600); return; }
        timeout = setTimeout(tick, 70);
      } else {
        s.ci--;
        setText(word.slice(0, s.ci));
        if (s.ci === 0) { s.del = false; s.wi++; timeout = setTimeout(tick, 280); return; }
        timeout = setTimeout(tick, 34);
      }
    };
    timeout = setTimeout(tick, 400);
    return () => clearTimeout(timeout);
  }, [lang]);
  return text;
}

function Typewriter({ words, lang }) {
  const typed = useTypewriter(words, lang);
  return <div className="hero-role mono">{typed}<span className="cursor"></span></div>;
}

/* ---------- Hero ---------- */
function Hero({ lang, t }) {
  const roles = PORTFOLIO.roles[lang];
  const cardRef = useRef(null);

  // subtle 3d tilt on the terminal card
  const onMove = (e) => {
    const el = cardRef.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `rotateY(${px * 8}deg) rotateX(${-py * 8}deg) translateZ(0)`;
  };
  const onLeave = () => { if (cardRef.current) cardRef.current.style.transform = "rotateY(0) rotateX(0)"; };

  return (
    <section className="hero" id="top">
      <div className="container">
        <div className="hero-grid">
          <div>
            <Reveal>
              <div className="hero-status"><span className="pulse"></span>{t.hero.status}</div>
            </Reveal>
            <Reveal delay={80}>
              <h1>{t.hero.h1a} <span className="grad">{t.hero.h1b}</span></h1>
            </Reveal>
            <div className="hero-role-wrap"><Typewriter words={roles} lang={lang} /></div>
            <Reveal delay={160}><p className="hero-desc">{t.hero.desc}</p></Reveal>
            <Reveal delay={220}>
              <div className="hero-cta">
                <a className="btn btn-primary" href="#projects"><Icon name="spark" size={17} /> {t.hero.ctaPrimary}</a>
                <a className="btn btn-ghost" href="#contact">{t.hero.ctaGhost} <Icon name="arrow" size={16} /></a>
              </div>
            </Reveal>
            <Reveal delay={300}>
              <div className="hero-stats">
                {t.hero.stats.map((s, i) => (
                  <div className="hero-stat" key={i}>
                    <div className="num">{s.num}</div>
                    <div className="lbl">{s.lbl}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={200}>
            <div className="term" ref={cardRef} onMouseMove={onMove} onMouseLeave={onLeave}
                 style={{ transition: "transform .3s var(--ease)" }}>
              <div className="term-bar">
                <i className="r"></i><i className="y"></i><i className="g"></i>
                <span>breno@dev ~ developer.ts</span>
              </div>
              <div className="term-body">
                <div className="ln"><span className="c-key">const</span> <span className="c-fn">breno</span> = {"{"}</div>
                <div className="ln">&nbsp;&nbsp;role: <span className="c-str">"Full Stack & AI"</span>,</div>
                <div className="ln">&nbsp;&nbsp;stack: [<span className="c-str">"Python"</span>, <span className="c-str">"TS"</span>, <span className="c-str">"Node"</span>],</div>
                <div className="ln">&nbsp;&nbsp;focus: <span className="c-str">"automation + ML"</span>,</div>
                <div className="ln">&nbsp;&nbsp;projects: <span className="c-fn">5</span>,</div>
                <div className="ln">&nbsp;&nbsp;<span className="c-fn">ship</span>: () =&gt; <span className="c-key">true</span>,</div>
                <div className="ln">{"}"};</div>
                <div className="ln" style={{ marginTop: 10 }}><span className="c-com">// always learning ↗</span></div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- App ---------- */
export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem("port_lang") || "pt");
  useEffect(() => {
    localStorage.setItem("port_lang", lang);
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);
  const t = PORTFOLIO.i18n[lang];
  const { progress } = useScroll();

  return (
    <>
      <div className="scroll-bar" style={{ width: progress + "%" }}></div>
      <Nav lang={lang} setLang={setLang} t={t} />
      <main className="wrap">
        <Hero lang={lang} t={t} />
        <About lang={lang} t={t} />
        <Projects lang={lang} t={t} />
        <Experience lang={lang} t={t} />
        <Skills lang={lang} t={t} />
        <EducationLanguages lang={lang} t={t} />
        <Contact lang={lang} t={t} />
        <footer className="footer container">
          <span>© 2026 Breno Amorim</span>
          <span>{t.footer}</span>
        </footer>
      </main>
    </>
  );
}

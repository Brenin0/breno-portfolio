/* ============ Radial Orbital Projects ============ */
import { useState, useEffect, useRef } from "react";
import { Icon } from "./Icon.jsx";
import { PORTFOLIO } from "./data.js";

export function OrbitalProjects({ lang, t }) {
  const projects = PORTFOLIO.projects;
  const [rotation, setRotation] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [activeId, setActiveId] = useState(null);
  const drag = useRef({ on: false, startX: 0, startAngle: 0, moved: false });
  const stageRef = useRef(null);

  const RADIUS = 215;

  // auto rotation
  useEffect(() => {
    if (!autoRotate) return;
    const timer = setInterval(() => {
      setRotation((p) => Number(((p + 0.25) % 360).toFixed(3)));
    }, 32);
    return () => clearInterval(timer);
  }, [autoRotate]);

  const getRelated = (id) => {
    const p = projects.find((x) => x.id === id);
    return p ? p.relatedIds : [];
  };
  const isRelated = (id) => activeId != null && getRelated(activeId).includes(id);

  const centerOnNode = (id) => {
    const idx = projects.findIndex((p) => p.id === id);
    const target = (idx / projects.length) * 360;
    setRotation(270 - target);
  };

  const toggle = (id) => {
    if (activeId === id) {
      setActiveId(null);
      setAutoRotate(true);
    } else {
      setActiveId(id);
      setAutoRotate(false);
      centerOnNode(id);
    }
  };

  const reset = () => {
    setActiveId(null);
    setAutoRotate(true);
  };

  // drag to rotate
  const onDown = (e) => {
    if (e.target.closest(".node")) return;
    drag.current = { on: true, startX: e.clientX, startAngle: rotation, moved: false };
    setAutoRotate(false);
  };
  const onMove = (e) => {
    if (!drag.current.on) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 3) drag.current.moved = true;
    setRotation(Number((drag.current.startAngle + dx * 0.35).toFixed(3)));
  };
  const onUp = (e) => {
    if (drag.current.on && !drag.current.moved && !e.target.closest(".node")) {
      reset();
    }
    drag.current.on = false;
    if (activeId == null) setAutoRotate(true);
  };

  const pos = (index) => {
    const angle = ((index / projects.length) * 360 + rotation) % 360;
    const rad = (angle * Math.PI) / 180;
    const x = RADIUS * Math.cos(rad);
    const y = RADIUS * Math.sin(rad);
    const z = Math.round(100 + 50 * Math.cos(rad));
    const opacity = Math.max(0.45, Math.min(1, 0.45 + 0.55 * ((1 + Math.sin(rad)) / 2)));
    return { x, y, z, opacity };
  };

  return (
    <div>
      <div
        className="orbital-stage"
        ref={stageRef}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={() => { drag.current.on = false; }}
        style={{ cursor: drag.current.on ? "grabbing" : "grab" }}
      >
        <div className="orbital-inner">
          {/* core */}
          <div className="orbit-core">
            <div className="core-ping" style={{ width: 96, height: 96 }}></div>
            <div className="core-ping" style={{ width: 120, height: 120, animationDelay: "0.6s" }}></div>
            <div className="core-dot">BA</div>
          </div>

          {/* rings */}
          <div className="orbit-ring" style={{ width: RADIUS * 2, height: RADIUS * 2 }}></div>
          <div className="orbit-ring" style={{ width: 150, height: 150, opacity: 0.6 }}></div>

          {/* nodes */}
          {projects.map((p, i) => {
            const P = pos(i);
            const expanded = activeId === p.id;
            const related = isRelated(p.id);
            const eSize = p.energy * 0.55 + 46;
            return (
              <div
                key={p.id}
                className={"node" + (expanded ? " expanded" : "") + (related ? " related" : "")}
                style={{
                  transform: `translate(${P.x}px, ${P.y}px)`,
                  zIndex: expanded ? 300 : P.z,
                  opacity: expanded ? 1 : (activeId != null && !related ? 0.35 : P.opacity),
                }}
                onClick={(e) => { e.stopPropagation(); if (!drag.current.moved) toggle(p.id); }}
              >
                <div className="node-energy" style={{ width: eSize, height: eSize }}></div>
                <div className="node-dot"><Icon name={p.icon} size={19} /></div>
                <div className="node-label">{p.title[lang]}</div>

                {expanded && (
                  <div className="node-card" onClick={(e) => e.stopPropagation()}>
                    <div className="nc-stem"></div>
                    <div className="nc-top">
                      <span className={"nc-badge " + (p.status === "completed" ? "completed" : "progress")}>
                        {p.status === "completed" ? (lang === "pt" ? "CONCLUÍDO" : "COMPLETED") : (lang === "pt" ? "EM ANDAMENTO" : "IN PROGRESS")}
                      </span>
                      <span className="nc-num">{p.tag[lang]} · {p.date}</span>
                    </div>
                    <h4>{p.title[lang]}</h4>
                    <p>{p.desc[lang]}</p>
                    <div className="nc-stack">
                      {p.stack.map((s) => <span key={s}>{s}</span>)}
                    </div>
                    <div className="nc-links">
                      <a href={p.repo} target="_blank" rel="noreferrer"><Icon name="github" size={13} /> GitHub</a>
                    </div>
                    {p.relatedIds.length > 0 && (
                      <div className="nc-related">
                        <div className="rl">{lang === "pt" ? "Projetos conectados" : "Connected projects"}</div>
                        <div className="rbtns">
                          {p.relatedIds.map((rid) => {
                            const rp = projects.find((x) => x.id === rid);
                            return (
                              <button key={rid} onClick={(e) => { e.stopPropagation(); toggle(rid); }}>
                                {rp.title[lang]} <Icon name="arrow" size={9} />
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <p className="orbital-hint">{t.projects.hint}</p>

      {/* mobile fallback list */}
      <div className="proj-list">
        {projects.map((p) => (
          <div className="proj-card" key={p.id}>
            <div className="nc-top">
              <span className={"nc-badge " + (p.status === "completed" ? "completed" : "progress")}>
                {p.status === "completed" ? (lang === "pt" ? "CONCLUÍDO" : "COMPLETED") : (lang === "pt" ? "EM ANDAMENTO" : "IN PROGRESS")}
              </span>
              <span className="nc-num">{p.date}</span>
            </div>
            <h4 style={{ marginTop: 10 }}>{p.title[lang]}</h4>
            <p>{p.desc[lang]}</p>
            <div className="nc-stack">
              {p.stack.map((s) => <span key={s}>{s}</span>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

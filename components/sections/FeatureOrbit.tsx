"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import type { Dictionary } from "@/lib/i18n";
import { FeatureIcon, featureKeys } from "@/components/visual/FeatureIcon";
import { PhoneScreen } from "@/components/visual/PhoneScreen";

const STEP = Math.PI / 7; // angle between two neighbours on the arc
const MOBILE_MAX = 760;
const FADE_MS = 180;

export interface OrbitGeometry {
  cx: number;
  cy: number;
  R: number;
  /** Angle where the active item sits: 0 = right of the centre (desktop), -90deg = above it (phone). */
  base: number;
}

/** Desktop: circle centred off-screen left, arc hugging the left edge. Phone: centred below the screen, arc rising from the bottom. */
export function orbitGeometry(W: number, H: number): OrbitGeometry {
  return W <= MOBILE_MAX
    ? { cx: W / 2, cy: H + 40, R: Math.min(W * 0.85, H * 0.46), base: -Math.PI / 2 }
    : { cx: -Math.min(W * 0.12, 160), cy: H / 2, R: Math.min(H * 0.42, W * 0.36), base: 0 };
}

/** Where item `n` sits when the wheel has turned to (fractional) position `pos`. */
export function placeNode(n: number, pos: number, g: OrbitGeometry) {
  const d = n - pos;
  const a = g.base + d * STEP;
  const closeness = Math.max(0, 1 - Math.abs(d));
  return {
    x: g.cx + g.R * Math.cos(a),
    y: g.cy + g.R * Math.sin(a),
    scale: 1 + 0.55 * closeness,
    opacity: Math.max(0, 1 - Math.max(0, Math.abs(d) - 2.6) / 1.2),
  };
}

type Props = { t: Dictionary["features"]; mock: Dictionary["mock"] };

export function FeatureOrbit({ t, mock }: Props) {
  const N = featureKeys.length;
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRefs = useRef<(HTMLDivElement | null)[]>([]);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const geo = useRef<OrbitGeometry>({ cx: 0, cy: 0, R: 0, base: 0 });
  const activeRef = useRef(0);
  const fadeTimer = useRef<number | undefined>(undefined);

  const [active, setActive] = useState(0); // drives the node highlight immediately
  const [shown, setShown] = useState(0); // drives the panel, swapped after the fade-out
  const [fading, setFading] = useState(false);

  const render = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const span = Math.max(1, rect.height - window.innerHeight);
    const pos = Math.max(0, Math.min(1, -rect.top / span)) * (N - 1);

    nodeRefs.current.forEach((el, n) => {
      if (!el) return;
      const p = placeNode(n, pos, geo.current);
      el.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) scale(${p.scale.toFixed(3)})`;
      el.style.opacity = p.opacity.toFixed(2);
      el.tabIndex = p.opacity > 0.1 ? 0 : -1;
    });

    const next = Math.round(pos);
    if (next !== activeRef.current) {
      activeRef.current = next;
      setActive(next);
      setFading(true);
      window.clearTimeout(fadeTimer.current);
      fadeTimer.current = window.setTimeout(() => {
        setShown(activeRef.current);
        setFading(false);
      }, FADE_MS);
    }
  }, [N]);

  const layout = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const g = orbitGeometry(stage.clientWidth, stage.clientHeight);
    geo.current = g;
    [0.62, 1, 1.28].forEach((k, i) => {
      const el = ringRefs.current[i];
      if (!el) return;
      const r = g.R * k;
      el.style.width = el.style.height = `${2 * r}px`;
      el.style.left = `${g.cx - r}px`;
      el.style.top = `${g.cy - r}px`;
    });
    render();
  }, [render]);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        render();
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const resize = new ResizeObserver(layout);
    if (stageRef.current) resize.observe(stageRef.current);
    layout();
    return () => {
      window.removeEventListener("scroll", onScroll);
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.clearTimeout(fadeTimer.current);
    };
  }, [layout, render]);

  const go = (i: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const target = Math.max(0, Math.min(N - 1, i));
    const top = section.offsetTop + ((section.offsetHeight - window.innerHeight) * target) / (N - 1);
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: top + 1, behavior: reduce ? "auto" : "smooth" });
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      go(active + 1);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      go(active - 1);
    }
  };

  const item = t.items[shown];

  return (
    <section ref={sectionRef} className="orbit" id="features" aria-label={t.title} style={{ "--n": N } as CSSProperties}>
      <div ref={stageRef} className="stage" onKeyDown={onKeyDown}>
        {["ring inner", "ring", "ring"].map((cls, i) => (
          <div key={i} className={cls} ref={(el) => void (ringRefs.current[i] = el)} />
        ))}
        <div>
          {featureKeys.map((key, n) => (
            <button
              key={key}
              type="button"
              className={n === active ? "node on" : "node"}
              aria-label={t.items[n].title}
              aria-current={n === active ? "true" : undefined}
              ref={(el) => void (nodeRefs.current[n] = el)}
              onClick={() => go(n)}
            >
              <FeatureIcon name={key} />
              <span>{t.items[n].title}</span>
            </button>
          ))}
        </div>
        <div className="side">
          <div className="head">
            <p>{t.kicker}</p>
            <h2>{t.title}</h2>
          </div>
          <div className={fading ? "panel fade" : "panel"} aria-live="polite">
            <div className="phone swap">
              <div className="scr">
                <PhoneScreen feature={featureKeys[shown]} m={mock} />
              </div>
            </div>
            <div className="txt swap">
              <span className="k">{item.tag}</span>
              <h3>{item.title}</h3>
              <p className="d">{item.body}</p>
              <ul>
                {item.chips.map((chip) => (
                  <li key={chip}>{chip}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="count">
            <button type="button" aria-label={t.prev} onClick={() => go(active - 1)}>
              ↑
            </button>
            <button type="button" aria-label={t.next} onClick={() => go(active + 1)}>
              ↓
            </button>
            <span>
              {active + 1} / {N}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

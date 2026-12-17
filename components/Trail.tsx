"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  SIDE, advance, arrows, getScore, getTickDelay, initial, pause, steer, toggle,
} from "@/lib/trail";
import styles from "./Trail.module.css";

const BEST_KEY = "kar.trail.best";

const hints = {
  auto: "Click or use arrow keys to play",
  play: "Arrows to steer · Space to pause",
  paused: "Click or press Space to resume",
  retry: "Game over · Click to retry",
  won: "Board cleared · Play again",
};

export default function Trail() {
  const button = useRef<HTMLButtonElement>(null);
  const [game, setGame] = useState(initial);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const { mode, trail, target, best } = game;
  const score = getScore(game);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const motionChanged = () => setReduced(reducedMotion.matches);
    const onBlur = () => setGame(pause);
    const observer = new IntersectionObserver(([entry]) => {
      motionChanged();
      const inView = entry.intersectionRatio >= 0.5;
      setVisible(inView);
      if (!inView) return onBlur();
      try {
        const saved = Number(localStorage.getItem(BEST_KEY));
        if (saved > 0) setGame(g => ({ ...g, best: Math.max(saved, g.best) }));
      } catch { /* Storage is optional. */ }
    }, { threshold: 0.5 });
    observer.observe(button.current!);
    reducedMotion.addEventListener("change", motionChanged);
    window.addEventListener("blur", onBlur);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", motionChanged);
      window.removeEventListener("blur", onBlur);
    };
  }, []);

  useEffect(() => {
    const delay = getTickDelay(mode, score, reduced);
    if (!visible || delay === null) return;
    const timer = window.setInterval(() => {
      const random = Math.random();
      setGame(g => advance(g, random));
    }, delay);
    return () => window.clearInterval(timer);
  }, [visible, mode, reduced, score]);

  useEffect(() => {
    if (!best) return;
    try { localStorage.setItem(BEST_KEY, String(best)); } catch { /* Session only. */ }
  }, [best]);

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "Escape") setGame(pause);
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    const turn = arrows[event.key];
    if (!turn) return;
    event.preventDefault();
    if (event.repeat) return;
    setGame(g => steer(g, turn));
  }

  return (
    <button type="button" className={styles.game} ref={button} onClick={() => setGame(toggle)}
      onBlur={() => setGame(pause)} onKeyDown={onKeyDown}>
      <span className={styles.status}>
        <span>Trail.exe</span><span>Score {score} · Best {best}</span>
        <span>{mode === "auto" && reduced ? "Ready" : mode}</span>
      </span>
      <svg className={styles.board} viewBox="0 0 130 130" aria-hidden="true">
        <g stroke="#252525" strokeWidth=".3">
          {Array.from({ length: SIDE - 1 }, (_, i) => (i + 1) * 10).map(at => (
            <path key={at} d={`M${at} 0v130M0 ${at}h130`} />
          ))}
        </g>
        {target >= 0 && <circle cx={(target % SIDE) * 10 + 5}
          cy={Math.floor(target / SIDE) * 10 + 5} r="2" fill="#f2f2f0" />}
        {trail.map((cell, i) => (
          <rect key={cell} x={(cell % SIDE) * 10} y={Math.floor(cell / SIDE) * 10}
            width="10" height="10" fill={i ? "#bcbcb4" : "#fff"} shapeRendering="crispEdges" />
        ))}
      </svg>
      <span aria-live="polite">{hints[mode]}</span>
    </button>
  );
}

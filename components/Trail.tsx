"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import styles from "./Trail.module.css";

const SIDE = 13;
const CELLS = Array.from({ length: SIDE * SIDE }, (_, i) => i);
const BEST_KEY = "kar.trail.best";
const arrows: Record<string, number> = {
  ArrowLeft: -1, ArrowRight: 1, ArrowUp: -SIDE, ArrowDown: SIDE,
};

// The idle trail traces a pixel A for Adam, one square at a time.
const route = [
  [2,10], [2,9], [2,8], [2,7], [2,6], [2,5], [2,4], [3,4], [3,3], [4,3],
  [4,2], [5,2], [6,2], [7,2], [8,2], [8,3], [9,3], [9,4], [10,4], [10,5],
  [10,6], [10,7], [10,8], [10,9], [10,10], [9,10], [8,10], [8,9], [8,8],
  [8,7], [7,7], [6,7], [5,7], [4,7], [4,8], [4,9], [4,10], [3,10],
].map(([x, y]) => y * SIDE + x);

type Game = {
  mode: "auto" | "play" | "paused" | "retry" | "won";
  trail: number[];
  direction: number;
  turn: number;
  target: number;
  best: number;
};

const initial: Game = {
  mode: "auto", trail: route.slice(0, 30).reverse(), direction: -SIDE,
  turn: -SIDE, target: -1, best: 0,
};

// Favor long straight runs, turning into free space at the edge of the trail.
function wander(game: Game, random: number): Game {
  const [head] = game.trail;
  const body = game.trail.length < 34 ? game.trail : game.trail.slice(0, -1);
  const choices = Object.values(arrows).filter(step => {
    const next = head + step;
    return next >= 0 && next < CELLS.length && !body.includes(next) &&
      Math.abs(next % SIDE - head % SIDE) <= 1;
  });
  if (!choices.length) {
    const reversed = [...game.trail].reverse();
    return { ...game, trail: reversed.slice(0, -1), direction: reversed[0] - reversed[1] };
  }
  const step = choices.includes(game.direction) && random < .85
    ? game.direction : choices[Math.floor(random * choices.length)];
  return { ...game, trail: [head + step, ...body], direction: step };
}

function start(best: number, direction = 1): Game {
  const head = 6 * SIDE + 6 - direction * 3;
  return {
    mode: "play", best, direction, turn: direction,
    trail: [head, head - direction, head - direction * 2],
    target: head + direction * 5,
  };
}

function advance(game: Game, random: number): Game {
  const { trail, turn, target, mode } = game;
  if (mode === "auto") return wander(game, random);
  if (mode !== "play") return game;
  const head = trail[0] + turn;
  const grew = head === target;
  const body = grew ? trail : trail.slice(0, -1);
  const crossedEdge = Math.abs((head % SIDE) - (trail[0] % SIDE)) > 1;
  if (head < 0 || head >= CELLS.length || crossedEdge || body.includes(head)) {
    return { ...game, mode: "retry" };
  }

  const moved = { ...game, direction: turn, trail: [head, ...body] };
  if (!grew) return moved;
  const free = CELLS.filter(cell => !moved.trail.includes(cell));
  return {
    ...moved, best: Math.max(game.best, moved.trail.length - 3),
    mode: free.length ? "play" : "won",
    target: free[Math.floor(random * free.length)] ?? -1,
  };
}

function pause(game: Game): Game {
  return game.mode === "play" ? { ...game, mode: "paused" } : game;
}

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
  const score = mode === "auto" ? 0 : trail.length - 3;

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
    const autoplay = mode === "auto" && !reduced;
    if (!visible || (!autoplay && mode !== "play")) return;
    const timer = window.setInterval(() => {
      const random = Math.random();
      setGame(g => advance(g, random));
    }, mode === "auto" ? 106 : Math.max(100, 215 - score * 5));
    return () => window.clearInterval(timer);
  }, [visible, mode, reduced, score]);

  useEffect(() => {
    if (!best) return;
    try { localStorage.setItem(BEST_KEY, String(best)); } catch { /* Session only. */ }
  }, [best]);

  function toggle() {
    setGame(g => {
      if (g.mode === "play") return pause(g);
      if (g.mode === "paused") return { ...g, mode: "play" };
      return start(g.best);
    });
  }

  function steer(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "Escape") setGame(pause);
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    const turn = arrows[event.key];
    if (!turn) return;
    event.preventDefault();
    if (event.repeat) return;
    setGame(g => {
      if (g.mode !== "play" && g.mode !== "paused") return start(g.best, turn);
      if (turn === -g.direction) return g;
      return { ...g, mode: "play", turn };
    });
  }

  return (
    <button type="button" className={styles.game} ref={button} onClick={toggle}
      onBlur={() => setGame(pause)} onKeyDown={steer}>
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

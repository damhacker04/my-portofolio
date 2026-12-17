export const SIDE = 13;
const CELLS = Array.from({ length: SIDE * SIDE }, (_, i) => i);
export const arrows: Record<string, number> = {
  ArrowLeft: -1, ArrowRight: 1, ArrowUp: -SIDE, ArrowDown: SIDE,
};

// The idle trail starts out tracing a pixel A for Adam.
const initialTrail = [
  [2,10], [2,9], [2,8], [2,7], [2,6], [2,5], [2,4], [3,4], [3,3], [4,3],
  [4,2], [5,2], [6,2], [7,2], [8,2], [8,3], [9,3], [9,4], [10,4], [10,5],
  [10,6], [10,7], [10,8], [10,9], [10,10], [9,10], [8,10], [8,9], [8,8], [8,7],
].map(([x, y]) => y * SIDE + x).reverse();

export type Game = {
  mode: "auto" | "play" | "paused" | "retry" | "won";
  trail: number[];
  direction: number;
  turn: number;
  target: number;
  best: number;
};

export const initial: Game = {
  mode: "auto", trail: initialTrail, direction: -SIDE,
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

export function start(best: number, direction = 1): Game {
  const head = 6 * SIDE + 6 - direction * 3;
  return {
    mode: "play", best, direction, turn: direction,
    trail: [head, head - direction, head - direction * 2],
    target: head + direction * 5,
  };
}

export function advance(game: Game, random: number): Game {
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
    ...moved, best: Math.max(game.best, getScore(moved)),
    mode: free.length ? "play" : "won",
    target: free[Math.floor(random * free.length)] ?? -1,
  };
}

export function pause(game: Game): Game {
  return game.mode === "play" ? { ...game, mode: "paused" } : game;
}

export function toggle(game: Game): Game {
  if (game.mode === "play") return pause(game);
  if (game.mode === "paused") return { ...game, mode: "play" };
  return start(game.best);
}

export function steer(game: Game, turn: number): Game {
  if (game.mode !== "play" && game.mode !== "paused") return start(game.best, turn);
  if (turn === -game.direction) return game;
  return { ...game, mode: "play", turn };
}

export function getScore(game: Game): number {
  return game.mode === "auto" ? 0 : game.trail.length - 3;
}

export function getTickDelay(mode: Game["mode"], score: number, reduced = false): number | null {
  if (mode === "auto" && !reduced) return 106;
  return mode === "play" ? Math.max(100, 215 - score * 5) : null;
}

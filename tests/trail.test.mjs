import assert from "node:assert/strict";
import test from "node:test";
import {
  SIDE, advance, arrows, getScore, getTickDelay, initial, pause, start, steer, toggle,
} from "../lib/trail.ts";

function tick(game, count = 1) {
  for (let i = 0; i < count; i++) game = advance(game, 0.5);
  return game;
}

test("each starting direction reaches its first target in five moves", () => {
  for (const direction of Object.values(arrows)) {
    const game = steer(initial, direction);
    assert.equal(game.mode, "play");
    assert.equal(getScore(tick(game, 4)), 0);
    const scored = tick(game, 5);
    assert.equal(scored.trail[0], game.target);
    assert.equal(getScore(scored), 1);
    assert.equal(scored.best, 1);
    assert.ok(!scored.trail.includes(scored.target));
  }
});

test("a turn changes the next move, but a reversal is ignored", () => {
  const game = start(0);
  assert.deepEqual(tick(steer(game, arrows.ArrowLeft)), tick(game));
  const down = tick(steer(game, arrows.ArrowDown));
  assert.equal(down.trail[0], game.trail[0] + SIDE);
});

test("pausing freezes the trail and resuming continues the same run", () => {
  const game = tick(start(0), 4);
  const paused = pause(game);
  assert.equal(paused.mode, "paused");
  assert.deepEqual(tick(paused), paused);
  assert.deepEqual(toggle(paused), game);
});

test("crossing the right edge ends the run without losing a previous best", () => {
  const edge = tick(start(7), 9);
  assert.equal(edge.mode, "play");
  const collision = tick(edge);
  assert.equal(collision.mode, "retry");
  const retry = toggle(collision);
  assert.equal(retry.mode, "play");
  assert.equal(retry.best, 7);
  assert.equal(getScore(retry), 0);
});

test("entering the departing tail is legal, entering the body is a collision", () => {
  const loop = [SIDE + 1, SIDE + 2, SIDE * 2 + 2, SIDE * 2 + 1];
  const game = steer(start(0, arrows.ArrowLeft), arrows.ArrowDown);
  assert.equal(tick({ ...game, trail: loop }).mode, "play");
  assert.equal(tick({ ...game, trail: [...loop, SIDE * 2] }).mode, "retry");
});

test("reduced motion stops autoplay only and active speed caps at 100 ms", () => {
  assert.equal(getTickDelay("auto", 0), 106);
  assert.equal(getTickDelay("auto", 0, true), null);
  assert.equal(getTickDelay("play", 0, true), 215);
  assert.equal(getTickDelay("play", 1), 210);
  assert.equal(getTickDelay("play", 30), 100);
  for (const mode of ["paused", "retry", "won"]) assert.equal(getTickDelay(mode, 0), null);
});

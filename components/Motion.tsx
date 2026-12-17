"use client";

import { useCallback, useLayoutEffect, useRef } from "react";
import { startTransition } from "./navigationMotion";
import { usePageTransition } from "./usePageTransition";
import Pointer from "./Pointer";
import Wordmark from "./Wordmark";

function dismissIntro() {
  delete document.documentElement.dataset.intro;
}

function IntroScreen() {
  useLayoutEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" || event.key === "Tab") dismissIntro();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="intro-screen" aria-hidden onClick={dismissIntro}
      onAnimationEnd={event => {
        if (event.target === event.currentTarget) dismissIntro();
      }}>
      <div><Wordmark /></div>
    </div>
  );
}

export default function Motion() {
  const overlay = useRef<HTMLDivElement>(null);
  const shape = useRef<SVGPathElement>(null);
  const title = useRef<HTMLSpanElement>(null);

  const start = useCallback((link: HTMLAnchorElement, event: MouseEvent) => {
    if (!overlay.current || !shape.current || !title.current) return;
    dismissIntro();
    return startTransition(link, event, {
      layer: overlay.current, path: shape.current, title: title.current,
    });
  }, []);
  usePageTransition(start);

  return (
    <>
      <IntroScreen />
      <div className="ink-screen" hidden ref={overlay} aria-hidden>
        <svg width="100%" height="100%"><path ref={shape} fillRule="evenodd" /></svg>
        <span ref={title} />
      </div>
      <Pointer />
    </>
  );
}

"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { inkTransition, projectTransition } from "./navigationMotion";
import Pointer from "./Pointer";

export default function Motion() {
  const pathname = usePathname();
  const router = useRouter();
  const overlay = useRef<HTMLDivElement>(null);
  const shape = useRef<SVGPathElement>(null);
  const title = useRef<HTMLSpanElement>(null);
  const arriving = useRef<((pathname: string) => void) | null>(null);

  useLayoutEffect(() => {
    arriving.current?.(pathname);
  }, [pathname]);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancel: (() => void) | undefined;
    const dismissIntro = () => { delete root.dataset.intro; };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Tab") dismissIntro();
    };
    const reset = () => cancel?.();

    function navigate(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.altKey ||
        event.ctrlKey || event.shiftKey || reduced.matches || !(event.target instanceof Element)) return;
      const link = event.target.closest("a");
      if (!(link instanceof HTMLAnchorElement) || link.hasAttribute("download") ||
        (link.target && link.target !== "_self") || link.origin !== location.origin ||
        link.pathname === location.pathname || !link.getAttribute("href")?.startsWith("/")) return;
      event.preventDefault();
      if (cancel) return;
      dismissIntro();
      const rect = link.getBoundingClientRect();
      const point = event.detail ? { x: event.clientX, y: event.clientY } :
        { x: rect.left + rect.width/2, y: rect.top + rect.height/2 };
      const {pathname: path, search, hash} = link;
      const url = path + search + hash;
      const label = link.dataset.title || path.split("/").pop()?.replaceAll("-", " ") || "Index";
      const project = path.startsWith("/work/") && projectTransition(link);
      const transition = project || inkTransition({
        layer: overlay.current!, path: shape.current!, title: title.current!,
      }, point, label);
      root.dataset.changing = "";
      router.prefetch(url);
      const push = window.setTimeout(() => router.push(url), transition.delay);
      // A failed request or an interrupted navigation must never trap the page.
      const timeout = window.setTimeout(reset, 6500);
      const finish = () => {
        clearTimeout(push);
        clearTimeout(timeout);
        transition.clear();
        delete root.dataset.changing;
        arriving.current = null;
        cancel = undefined;
      };
      cancel = finish;
      arriving.current = destination => {
        if (destination !== path || reduced.matches) return finish();
        if (!hash) window.scrollTo(0, 0);
        transition.reveal(finish);
      };
    }
    document.addEventListener("click", navigate, true);
    document.addEventListener("keydown", escape);
    window.addEventListener("popstate", reset);
    window.addEventListener("pagehide", reset);
    return () => {
      reset();
      document.removeEventListener("click", navigate, true);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("popstate", reset);
      window.removeEventListener("pagehide", reset);
    };
  }, [router]);

  return (
    <>
      <div className="intro-screen" aria-hidden onClick={() => delete document.documentElement.dataset.intro}
        onAnimationEnd={e => {
          if (e.target === e.currentTarget) delete document.documentElement.dataset.intro;
        }}>
        <div>K<span>aesar&nbsp;</span>A<span>dam&nbsp;</span>R<span>afano</span></div>
      </div>
      <div className="ink-screen" hidden ref={overlay} aria-hidden>
        <svg width="100%" height="100%"><path ref={shape} fillRule="evenodd" /></svg>
        <span ref={title} />
      </div>
      <Pointer />
    </>
  );
}

"use client";

import { useEffect, useRef } from "react";

export default function Pointer() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const cursor = ref.current!;
    const root = document.documentElement;
    const fine = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let x = -1, y = -1;
    function hide() {
      root.classList.remove("custom-pointer");
      delete cursor.dataset.mode;
    }
    function update() {
      const target = document.elementFromPoint(x, y);
      if (!fine.matches || !target || target.closest("input,textarea,select,[contenteditable],dialog")) {
        hide();
        return;
      }
      const mode = target.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ||
        (target.closest("a,button,label") ? "link" : "dot");
      if (cursor.dataset.mode !== mode) cursor.dataset.mode = mode;
      root.classList.add("custom-pointer");
      cursor.style.transform = `translate3d(${x}px,${y}px,0)`;
    }
    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse") return hide();
      x = event.clientX;
      y = event.clientY;
      update();
    }
    const changes = new MutationObserver(update);
    changes.observe(root, { attributeFilter: ["data-changing"] });
    document.addEventListener("pointermove", move, {passive:true});
    document.addEventListener("scroll", update, {passive:true});
    document.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    fine.addEventListener("change", hide);
    return () => {
      changes.disconnect();
      document.removeEventListener("pointermove", move);
      document.removeEventListener("scroll", update);
      document.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      fine.removeEventListener("change", hide);
      hide();
    };
  }, []);
  return (
    <div className="pointer" ref={ref} aria-hidden>
      <span className="pointer-view">
        <svg viewBox="0 0 32 32" width="28" height="28" fill="none">
          <path d="M1 31 31 1H1M31 1V31" stroke="currentColor" strokeWidth="1.6" />
        </svg>
        <span>View</span>
      </span>
    </div>
  );
}

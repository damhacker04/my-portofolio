import { useEffect, useRef, useState, type ReactNode } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import styles from "./case.module.css";

export default function PhoneGallery({ count, children }: { count: number; children: ReactNode }) {
  const row = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState({ left: false, right: false });

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const update = () => {
      const left = el.scrollLeft > 1;
      const right = el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
      setCanScroll(old => old.left === left && old.right === right ? old : { left, right });
    };
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, []);

  function scroll(direction: number) {
    const el = row.current;
    if (!el) return;
    const width = el.children[0].getBoundingClientRect().width;
    el.scrollBy({ left: direction * (width + parseFloat(getComputedStyle(el).columnGap)) });
  }

  return (
    <section className={`wrap ${styles.mobile}`} aria-labelledby="phones-title">
      <div className={styles.mobileHeader}>
        <h2 id="phones-title">On mobile</h2>
        <span>{count} {count === 1 ? "screen" : "screens"}</span>
        {(canScroll.left || canScroll.right) && (
          <div className={styles.controls}>
            <button type="button" aria-label="Previous mobile screen" disabled={!canScroll.left}
              onClick={() => scroll(-1)}><FiArrowLeft aria-hidden /></button>
            <button type="button" aria-label="Next mobile screen" disabled={!canScroll.right}
              onClick={() => scroll(1)}><FiArrowRight aria-hidden /></button>
          </div>
        )}
      </div>
      <div ref={row} className={styles.row}>{children}</div>
    </section>
  );
}

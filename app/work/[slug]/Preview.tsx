"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { FiArrowLeft, FiArrowRight, FiMaximize2, FiX } from "react-icons/fi";
import type { Screen } from "@/data/galleries";
import styles from "./case.module.css";

type Props = {
  name: string;
  desktop: Screen[];
  mobile: Screen[];
  children: ReactNode;
};

function PhoneGallery({ count, children }: { count: number; children: ReactNode }) {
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

export default function Preview({ name, desktop, mobile, children }: Props) {
  const modal = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const screens = [...desktop, ...mobile];

  function move(step: number) {
    setActive(i => i === null ? null : (i + step + screens.length) % screens.length);
  }

  function thumbnail(screen: Screen, index: number) {
    const phone = index >= desktop.length;
    return (
      <button className={phone ? styles.phone : styles.image} key={screen.src}
        type="button" data-cursor="view" data-project-hero={index === 0 || undefined}
        onClick={() => {
          setActive(index);
          modal.current?.showModal();
        }}
        aria-label={`Enlarge ${name}, ${screen.caption}`} aria-haspopup="dialog">
        <Image src={screen.src} alt={screen.caption}
          unoptimized={screen.src.startsWith("/screens/")} loading="eager"
          width={phone ? 390 : 1440} height={phone ? 844 : 810}
          sizes={phone ? "248px" : "(max-width: 900px) 92vw, 54vw"} />
        <FiMaximize2 aria-hidden />
      </button>
    );
  }

  return (
    <>
      <div className={`wrap ${styles.project}`}>
        {children}
        <div className={styles.gallery} data-case-gallery>
          {desktop.map(thumbnail)}
        </div>
      </div>
      {mobile.length > 0 && (
        <PhoneGallery count={mobile.length}>
          {mobile.map((screen, i) => thumbnail(screen, desktop.length + i))}
        </PhoneGallery>
      )}
      <dialog ref={modal} className={styles.viewer} aria-label={`${name} screenshots`}
        onClick={e => { if (e.currentTarget === e.target) modal.current?.close(); }}
        onClose={() => setActive(null)}
        onKeyDown={e => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
        onTouchStart={e => {
          const point = e.touches[0];
          touch.current = e.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
        }}
        onTouchEnd={e => {
          if (!touch.current) return;
          const dx = e.changedTouches[0].clientX - touch.current.x;
          const dy = e.changedTouches[0].clientY - touch.current.y;
          touch.current = null;
          if (Math.abs(dx) > Math.max(44, Math.abs(dy) * 1.5)) move(dx < 0 ? 1 : -1);
        }}>
        <button className={styles.close} type="button" onClick={() => modal.current?.close()}
          aria-label="Close screenshot"><FiX aria-hidden /></button>
        {active !== null && (
          <>
            <Image className={styles.full} data-phone={active >= desktop.length}
              key={screens[active].src} src={screens[active].src}
              alt={screens[active].caption} width={2560} height={1440} loading="eager" unoptimized />
            <div className={styles.toolbar}>
              <p role="status" aria-live="polite">
                <span>{active + 1} / {screens.length}</span>
                {screens[active].caption}
              </p>
              {screens.length > 1 && (
                <div className={styles.controls}>
                  <button type="button" aria-label="Previous screenshot" onClick={() => move(-1)}>
                    <FiArrowLeft aria-hidden />
                  </button>
                  <button type="button" aria-label="Next screenshot" onClick={() => move(1)}>
                    <FiArrowRight aria-hidden />
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}

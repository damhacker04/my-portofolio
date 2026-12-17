import Image from "next/image";
import { useImperativeHandle, useRef, useState, type Ref } from "react";
import { FiArrowLeft, FiArrowRight, FiX } from "react-icons/fi";
import type { Screen } from "@/data/galleries";
import styles from "./case.module.css";

export type LightboxHandle = {
  open(index: number): void;
};

type Props = {
  ref: Ref<LightboxHandle>;
  name: string;
  desktop: Screen[];
  mobile: Screen[];
};

export default function Lightbox({ ref, name, desktop, mobile }: Props) {
  const modal = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const screens = [...desktop, ...mobile];

  useImperativeHandle(ref, () => ({
    open(index: number) {
      setActive(index);
      modal.current?.showModal();
    },
  }), []);

  function move(step: number) {
    setActive(i => i === null ? null : (i + step + screens.length) % screens.length);
  }

  return (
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
  );
}

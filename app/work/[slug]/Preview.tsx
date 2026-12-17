"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { FiMaximize2 } from "react-icons/fi";
import type { Screen } from "@/data/galleries";
import Lightbox, { type LightboxHandle } from "./Lightbox";
import PhoneGallery from "./PhoneGallery";
import styles from "./case.module.css";

type Props = {
  name: string;
  desktop: Screen[];
  mobile: Screen[];
  children: ReactNode;
};

export default function Preview({ name, desktop, mobile, children }: Props) {
  const lightbox = useRef<LightboxHandle>(null);

  function thumbnail(screen: Screen, index: number) {
    const phone = index >= desktop.length;
    return (
      <button className={phone ? styles.phone : styles.image} key={screen.src}
        type="button" data-cursor="view" data-project-hero={index === 0 || undefined}
        onClick={() => lightbox.current?.open(index)}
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
      <Lightbox ref={lightbox} name={name} desktop={desktop} mobile={mobile} />
    </>
  );
}

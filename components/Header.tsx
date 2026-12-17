"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { email, linkedin } from "@/data/profile";
import Wordmark from "./Wordmark";

const pages = [
  ["/", "Index"], ["/work", "Work"], ["/notes", "Notes"],
  ["/about", "About"], ["/partner", "Partner"], ["/contact", "Contact"],
] as const;

const jakarta = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", second: "2-digit",
});

function LocalTime() {
  const [now, setNow] = useState("");
  useEffect(() => {
    const update = () => setNow(jakarta.format(new Date()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span className="local-time">Jakarta <b>— Indonesia</b> · <time>{now || "--:--:--"}</time></span>
  );
}

function Mark({ onClick }: { onClick?: () => void }) {
  return (
    <Link className="mark" href="/" aria-label="Kaesar Adam Rafano, home" onClick={onClick}>
      <Wordmark />
    </Link>
  );
}

export function Header() {
  const path = usePathname();
  const router = useRouter();
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  useEffect(() => {
    const onScroll = () => header.current?.classList.toggle("compact", window.scrollY > 24);
    const desktop = window.matchMedia("(min-width: 861px)");
    desktop.addEventListener("change", close);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      desktop.removeEventListener("change", close);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    close();
    if (path !== "/") return;
    // Preserve links shared before the portfolio had separate pages.
    const sections: Record<string, string> = {
      "#about": "/about", "#experience": "/about#experience", "#toolkit": "/about#toolkit",
      "#work": "/work", "#projects": "/work", "#contact": "/contact",
    };
    const visitSection = () => {
      const destination = sections[window.location.hash];
      if (destination) router.replace(destination);
    };
    visitSection();
    window.addEventListener("hashchange", visitSection);
    return () => window.removeEventListener("hashchange", visitSection);
  }, [path, router]);
  const current = (href: string) => (path === href || path.startsWith(href + "/")) ? "page" : undefined;

  return (
    <header ref={header} className="masthead wrap" data-partner={path === "/partner"}>
      <Mark />
      <nav aria-label="Primary" className="desktop-nav">
        {pages.slice(1).map(([href, label]) => (
          <Link href={href} key={href} aria-current={current(href)}>{label}</Link>
        ))}
        <LocalTime />
      </nav>
      <button type="button" className="menu-button" onClick={() => menu.current?.showModal()}
        aria-haspopup="dialog" aria-controls="navigation">
        Menu <span className="menu-icon" aria-hidden />
      </button>
      <dialog id="navigation" ref={menu} aria-label="Navigation">
        <div className="menu-inner wrap">
          <div className="menu-top">
            <Mark onClick={close} />
            <button type="button" className="menu-button" onClick={close}>
              Close <span className="menu-icon" aria-hidden />
            </button>
          </div>
          <nav aria-label="Mobile">
            {pages.map(([href, label], i) => (
              <Link key={href} href={href} onClick={close} aria-current={current(href)}>
                {label} <small>0{i + 1}</small>
              </Link>
            ))}
          </nav>
          <div className="menu-info">
            <a href={`mailto:${email}`}><span>Email</span>{email}</a>
            <a href={linkedin}><span>LinkedIn</span>Kaesar Adam Rafano</a>
            <span>Jakarta, Indonesia · Open to remote work</span>
          </div>
        </div>
      </dialog>
    </header>
  );
}

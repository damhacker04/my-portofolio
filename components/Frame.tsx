"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { email, linkedin, resume } from "@/data/profile";
import Trail from "./Trail";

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
      K<span>aesar&#160;</span>A<span>dam&#160;</span>R<span>afano</span>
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

export function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button type="button" className="theme-switch" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
      <span className="to-dark">Dark mode</span><span className="to-light">Light mode</span>
    </button>
  );
}

export function Footer() {
  const path = usePathname();
  if (path === "/contact") return null;
  return (
    <footer className="end">
      <div className="end-game"><Trail /></div>
      <div className="end-side">
        <Link className="end-invite" href="/contact">
          <div>
            <p className="end-title">Have a project in mind?</p>
            <p className="end-text">Tell me what you’re working on <br />and where I can help.</p>
          </div>
          <svg viewBox="0 0 100 100" fill="none" aria-hidden>
            <path d="M1 1H99V99M99 1 1 99" stroke="currentColor" strokeWidth="1.25"/>
          </svg>
        </Link>
        <div className="end-details">
          <a href={`mailto:${email}`}><span>Email</span>{email}</a>
          <a href={linkedin} target="_blank" rel="noreferrer"><span>LinkedIn</span>Kaesar Adam Rafano</a>
          <p><span>Location</span>Jakarta, Indonesia</p>
          <p><span>Available</span>Worldwide</p>
        </div>
        <div className="end-meta">
          <span>© {new Date().getFullYear()} Kaesar Adam Rafano</span>
          <a href={resume} download>CV</a>
          <ThemeSwitch />
        </div>
      </div>
    </footer>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { email, linkedin, resume } from "@/data/profile";
import { ThemeSwitch } from "./ThemeSwitch";
import Trail from "./Trail";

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

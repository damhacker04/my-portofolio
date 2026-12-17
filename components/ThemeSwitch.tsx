"use client";

import { useTheme } from "next-themes";

export function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button type="button" className="theme-switch" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
      <span className="to-dark">Dark mode</span><span className="to-light">Light mode</span>
    </button>
  );
}

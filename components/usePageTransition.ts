import { useLayoutEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

export type PageTransition = {
  delay: number;
  reveal(done: () => void): void;
  clear(): void;
};

type StartTransition = (link: HTMLAnchorElement, event: MouseEvent) => PageTransition | undefined;

function navigationLink(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.altKey ||
      event.ctrlKey || event.shiftKey || !(event.target instanceof Element)) return;
  const link = event.target.closest("a");
  if (!(link instanceof HTMLAnchorElement) || link.hasAttribute("download") ||
      (link.target && link.target !== "_self") || link.origin !== location.origin ||
      link.pathname === location.pathname || !link.getAttribute("href")?.startsWith("/")) return;
  return link;
}

export function usePageTransition(start: StartTransition) {
  const pathname = usePathname();
  const router = useRouter();
  const arriving = useRef<((pathname: string) => void) | null>(null);

  useLayoutEffect(() => {
    arriving.current?.(pathname);
  }, [pathname]);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancel: (() => void) | undefined;
    const reset = () => cancel?.();

    function navigate(event: MouseEvent) {
      if (reduced.matches) return;
      const link = navigationLink(event);
      if (!link) return;
      if (cancel) {
        event.preventDefault();
        return;
      }
      const transition = start(link, event);
      if (!transition) return;
      event.preventDefault();
      const { pathname: path, search, hash } = link;
      const url = path + search + hash;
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
    window.addEventListener("popstate", reset);
    window.addEventListener("pagehide", reset);
    return () => {
      reset();
      document.removeEventListener("click", navigate, true);
      window.removeEventListener("popstate", reset);
      window.removeEventListener("pagehide", reset);
    };
  }, [router, start]);
}

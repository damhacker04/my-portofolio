import type { PageTransition } from "./usePageTransition";

// The same irregular outline closes over the old page, then cuts a hole
// through the overlay to show the new page from the original click.
function contour(x: number, y: number, progress: number, reverse: boolean) {
  const w = window.innerWidth, h = window.innerHeight;
  const edge = Math.hypot(Math.max(x, w - x), Math.max(y, h - y));
  const p = progress;
  const radius = edge * (p * .09 + 1.14 * p ** 3);
  const lobes = .7 * (1 - Math.min(1, p * 1.26) ** 2);
  const points = Array.from({ length: 72 }, (_, i) => {
    const t = i * Math.PI / 36;
    const angle = t + p * .55 + (reverse ? .42 : 0);
    const r = radius * (1 + lobes * Math.sin(6*t + Math.cos(3*t)) +
      .055*Math.cos(8*t) + .03*Math.sin(13*t) + .02*Math.cos(21*t));
    return [x + r * Math.cos(angle), y + r * Math.sin(angle)];
  });
  let d = reverse ? `M0 0H${w}V${h}H0Z` : "";
  for (let i = 0; i <= points.length; i++) {
    const [a,b] = points[i % points.length];
    const [c,e] = points[(i + 1) % points.length];
    d += (i ? `Q${a} ${b} ` : "M") + `${(a+c)/2} ${(b+e)/2}`;
  }
  return d + "Z";
}

type Point = { x: number; y: number };
type Staging = {
  path: SVGPathElement;
  title: HTMLElement;
  layer: HTMLElement;
};

function inkTransition({ path, title, layer }: Staging, point: Point, label: string): PageTransition {
  let frame = 0;
  const paint = (reverse: boolean, duration: number, done?: () => void) => {
    const start = performance.now();
    function tick(now: number) {
      const p = Math.max(0, Math.min(1, (now - start) / duration));
      path.setAttribute("d", contour(point.x, point.y, p, reverse));
      if (p < 1) frame = requestAnimationFrame(tick);
      else done?.();
    }
    tick(start);
  };
  layer.hidden = false;
  title.textContent = label;
  title.dataset.long = String(label.length > 16);
  const start = performance.now();
  const appear = title.animate([{opacity: 0, transform: "translateY(8px)"}, {opacity: 1, transform: "none"}],
    { duration: 335, delay: 420, easing: "ease-out", fill: "backwards" });
  paint(false, 720);
  let timer = 0;
  return {
    delay: 735,
    reveal(done: () => void) {
      timer = window.setTimeout(() => {
        title.classList.add("leaving");
        paint(true, 555, done);
      }, Math.max(0, 1130 - (performance.now() - start)));
    },
    clear() {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      appear.cancel();
      layer.hidden = true;
      path.removeAttribute("d");
      title.classList.remove("leaving");
    }
  };
}

function projectTransition(link: HTMLAnchorElement): PageTransition | undefined {
  const preview = link.querySelector<HTMLElement>("[data-project-preview]");
  const image = preview?.querySelector("img");
  if (!preview || !image?.naturalWidth || !preview.offsetWidth ||
    parseFloat(getComputedStyle(preview).opacity) === 0) return;

  const from = preview.getBoundingClientRect();
  const replica = new Image();
  replica.alt = "";
  replica.src = image.currentSrc;
  replica.className = "moving-preview";
  replica.setAttribute("aria-hidden", "true");
  Object.assign(replica.style, {
    width: from.width + "px", height: from.height + "px",
    left: from.left + "px", top: from.top + "px",
  });
  document.body.appendChild(replica);
  const root = document.documentElement;
  root.dataset.flight = "out";
  let frame = 0;
  return {
    delay: 170,
    reveal(done: () => void) {
      root.dataset.flight = "in";
      frame = requestAnimationFrame(() => {
        const target = document.querySelector<HTMLElement>("[data-project-hero]");
        if (!target) return done();
        const to = target.getBoundingClientRect();
        const dx = to.left - from.left, dy = to.top - from.top;
        const transform = `translate(${dx}px,${dy}px) scale(${to.width/from.width},${to.height/from.height})`;
        const movement = replica.animate([{transform: "none"}, {transform}],
          {duration: 810, easing: "cubic-bezier(.65,0,.15,1)", fill: "forwards"});
        movement.onfinish = done;
      });
    },
    clear() {
      cancelAnimationFrame(frame);
      replica.remove();
      delete root.dataset.flight;
    }
  };
}

export function startTransition(link: HTMLAnchorElement, event: MouseEvent, stage: Staging): PageTransition {
  if (link.pathname.startsWith("/work/")) {
    const preview = projectTransition(link);
    if (preview) return preview;
  }

  // A keyboard click has no pointer position. Start at the center of the link.
  const rect = link.getBoundingClientRect();
  const point = event.detail
    ? { x: event.clientX, y: event.clientY }
    : { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  const label = link.dataset.title || link.pathname.split("/").pop()?.replaceAll("-", " ") || "Index";
  return inkTransition(stage, point, label);
}

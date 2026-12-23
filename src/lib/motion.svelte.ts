// The page's movement, in one place. Three rules: everything is readable with
// none of it (no script, reduced motion, or the visitor's own pause button);
// something moves only while it is on screen; and only transform, opacity and
// filter are animated.

export const motion = $state<{ still: boolean }>({ still: false });

export const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The pause button by the stage: stops every loop on the page, not only the clip. */
export function toggleStill() {
  motion.still = !motion.still;
  document.documentElement.toggleAttribute("data-still", motion.still);
}

/** Calls back each time the element comes on screen or leaves it. */
export function onScreen(el: Element, cb: (on: boolean) => void, threshold = 0.35) {
  const io = new IntersectionObserver(([en]) => cb(en.isIntersecting), { threshold });
  io.observe(el);
  return () => io.disconnect();
}

/** Counts up to `to` the first time the element is seen. Yields the text to show. */
export function countUp(el: Element, to: number, decimals: number, show: (s: string) => void) {
  if (reducedMotion() || el.getBoundingClientRect().top < innerHeight) return () => {};
  show((0).toFixed(decimals));
  let raf = 0;
  const stop = onScreen(el, (on) => {
    if (!on) return;
    stop();
    const t0 = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / 1400);
      show((to * (1 - (1 - k) ** 4)).toFixed(decimals));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  });
  return () => {
    stop();
    cancelAnimationFrame(raf);
  };
}

// What arrives on scroll. Hidden from script only, and only what is still below
// the first screen, so nothing visible blinks and a page without script is whole.
const ARRIVE = ".bcard,.areas li,.why-list li,.wall-card,.ucard,.scard,.wcard,.mway,.sec-card,.docset-pages figure,.kpi,.path,.faq details,.docs-card,.home-end h2 span,.co-chain>*";
const BLOOM = ".bcard,.areas a,.why-list li,.wall-card,.ucard,.scard,.mway,.sec-card,.docs-card";

/** Run after every navigation; returns the cleanup. */
export function enliven() {
  const bloom = (e: PointerEvent) => {
    const card = (e.target as Element).closest?.<HTMLElement>(BLOOM);
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  document.addEventListener("pointermove", bloom, { passive: true });
  if (reducedMotion()) return () => document.removeEventListener("pointermove", bloom);

  const io = new IntersectionObserver(
    (entries) => {
      // cards that arrive together come in one after another, left to right
      const batch = entries.filter((en) => en.isIntersecting).map((en) => en.target as HTMLElement);
      batch.forEach((el, i) => {
        el.style.setProperty("--wait", `${Math.min(i, 8) * 70}ms`);
        el.dataset.arrive = "in";
        io.unobserve(el);
      });
    },
    { rootMargin: "0px 0px -7% 0px" },
  );
  document.querySelectorAll<HTMLElement>(ARRIVE).forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.dataset.arrive = "wait";
    io.observe(el);
  });
  return () => {
    document.removeEventListener("pointermove", bloom);
    io.disconnect();
  };
}

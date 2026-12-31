/**
 * Shared motion utility — IntersectionObserver + a single cleanup surface.
 * Budget: ≤ 6KB. Reduced-motion aware (rule 01 §4, editorial plan §2.1).
 * No animation libraries, no rAF loops unless a scrubber needs one.
 */

/** True when the user has requested reduced motion. */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Wires `[data-reveal]` elements to an IntersectionObserver that adds
 * `.is-visible` once on entry. Elements with `data-reveal` must never wrap
 * AEO carve-out content (H1, Direct Answer, stats numerals, FAQ text).
 * Returns a cleanup function.
 */
export function initReveals(): () => void {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
    return () => {};
  }

  const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

  if (prefersReducedMotion()) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
  );

  elements.forEach((el) => observer.observe(el));
  return () => observer.disconnect();
}

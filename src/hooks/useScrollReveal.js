import { useEffect, useRef } from "react";

// Subtle entrance reveal without hiding elements before intersection.
export function useScrollReveal() {
  const rootRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia || !window.IntersectionObserver) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer;
    const animations = new Set();

    const stop = () => {
      observer?.disconnect();
      animations.forEach((a) => a.cancel());
      animations.clear();
    };

    const start = () => {
      stop();
      if (preference.matches || !rootRef.current) return;
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            observer.unobserve(entry.target);
            const anim = entry.target.animate(
              [
                { opacity: 0, translate: "0 18px" },
                { opacity: 1, translate: "0 0" },
              ],
              { duration: 520, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
            );
            animations.add(anim);
            anim.onfinish = () => animations.delete(anim);
          });
        },
        { threshold: 0.08 }
      );
      rootRef.current
        .querySelectorAll(".sectionHead, .bentoCard")
        .forEach((el) => observer.observe(el));
    };

    start();
    preference.addEventListener("change", start);
    return () => {
      stop();
      preference.removeEventListener("change", start);
    };
  }, []);

  return rootRef;
}

import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Progressive enhancement: without this component, all page content remains
 * visible. One passive listener and a single RAF update CSS transforms only.
 */
export default function MotionSystem() {
  const { pathname } = useLocation();

  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const revealNodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const show = (element: HTMLElement) => {
      element.classList.remove("reveal-pending");
      element.classList.add("reveal-visible");
    };
    let observer: IntersectionObserver | null = null;
    let frame = 0;

    const resetMotion = () => {
      root.style.setProperty("--hero-shift", "0px");
      root.style.setProperty("--hero-rotation", "0deg");
      revealNodes.forEach(show);
      observer?.disconnect();
    };

    if (!reducedMotion.matches && "IntersectionObserver" in window) {
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show(entry.target as HTMLElement);
            observer?.unobserve(entry.target);
          }
        }
      }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });

      // Never hide content already visible on initial render; reveal only items
      // further down the page, and show immediately if focused by keyboard.
      for (const node of revealNodes) {
        if (node.getBoundingClientRect().top < window.innerHeight * 0.91) show(node);
        else {
          node.classList.add("reveal-pending");
          observer.observe(node);
        }
      }
    } else revealNodes.forEach(show);

    const updateScroll = () => {
      frame = 0;
      const scrollTop = Math.max(0, window.scrollY);
      const limit = Math.max(1, root.scrollHeight - window.innerHeight);
      root.style.setProperty("--scroll-progress", String(Math.min(1, scrollTop / limit)));
      const allowArtMotion = pathname === "/" && !reducedMotion.matches && window.innerWidth >= 850;
      root.style.setProperty("--hero-shift", allowArtMotion ? `${Math.min(24, scrollTop * 0.055)}px` : "0px");
      root.style.setProperty("--hero-rotation", allowArtMotion ? `${Math.min(1.8, scrollTop * 0.003)}deg` : "0deg");
    };
    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScroll);
    };
    const onFocus = (event: FocusEvent) => {
      if (event.target instanceof Element) {
        const pending = event.target.closest<HTMLElement>(".reveal-pending");
        if (pending) { show(pending); observer?.unobserve(pending); }
      }
    };
    const onPreferenceChange = () => {
      if (reducedMotion.matches) resetMotion();
      requestUpdate();
    };

    updateScroll();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate, { passive: true });
    reducedMotion.addEventListener("change", onPreferenceChange);
    document.addEventListener("focusin", onFocus);
    return () => {
      observer?.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      reducedMotion.removeEventListener("change", onPreferenceChange);
      document.removeEventListener("focusin", onFocus);
      revealNodes.forEach(node => node.classList.remove("reveal-pending", "reveal-visible"));
      root.style.removeProperty("--scroll-progress");
      root.style.removeProperty("--hero-shift");
      root.style.removeProperty("--hero-rotation");
    };
  }, [pathname]);

  return null;
}

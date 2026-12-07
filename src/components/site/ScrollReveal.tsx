import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

// Animate content, not section backgrounds or nested containers.
const targets = [
  ".section-intro", ".state-group-head", ".state-card", ".explore-band",
  ".methodology-title", ".methodology-basis-title", ".about-image",
  ".about-copy", ".stats-row > div:not(.stats-roles)", ".author-role", ".journey-copy",
  ".clients-section", ".final-cta", ".certificates-heading",
  ".certificates-row", ".request-copy", ".contact-form", ".fit-card",
  ".product-card", ".steps-list > li", ".extra-section > h2",
  ".extra-section > p", ".outcome-cards > div",
].join(", ");

export function ScrollReveal() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    const main = document.querySelector("main");
    if (!main || !("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const seen = new WeakSet<Element>();
    const animations = new Map<Element, Animation>();
    // Elements below the fold are hidden up front, so they never flash visible before fading in.
    const hidden = new Set<HTMLElement>();
    const unhide = (element: Element) => {
      if (element instanceof HTMLElement && hidden.delete(element)) element.style.removeProperty("opacity");
    };

    const show = (element: Element) => {
      animations.get(element)?.finish();
      animations.delete(element);
    };
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (preference.matches) { unhide(entry.target); continue; }
        const siblings = entry.target.parentElement
          ? Array.from(entry.target.parentElement.children).filter((child) => child.matches(targets))
          : [];
        const delay = Math.min(Math.max(siblings.indexOf(entry.target), 0), 4) * 110;
        const animation = entry.target.animate([
          { opacity: 0, translate: "0 24px" },
          { opacity: 1, translate: "0 0" },
        ], {
          duration: 800,
          delay,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "both",
        });
        animations.set(entry.target, animation);
        animation.onfinish = () => {
          animations.delete(entry.target);
          unhide(entry.target);
          animation.cancel();
        };
      }
    }, { threshold: 0, rootMargin: "0px 0px -48px 0px" });

    const register = () => {
      for (const element of main.querySelectorAll(targets)) {
        if (seen.has(element)) continue;
        // Avoid animating both a container and its nested content.
        if (element.parentElement?.closest(targets)) continue;
        seen.add(element);
        if (!preference.matches && element instanceof HTMLElement) {
          // Already on screen at load: leave it alone (no hide-then-fade blink).
          if (element.getBoundingClientRect().top < window.innerHeight) continue;
          element.style.opacity = "0";
          hidden.add(element);
        }
        observer.observe(element);
      }
    };
    const mutations = new MutationObserver(register);
    register();
    mutations.observe(main, { childList: true, subtree: true });

    const onPreferenceChange = () => {
      if (preference.matches) animations.forEach((_, element) => show(element));
    };
    const onFocus = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      const target = event.target;
      animations.forEach((_, element) => {
        if (element.contains(target)) show(element);
      });
      hidden.forEach((element) => {
        if (element.contains(target)) { observer.unobserve(element); unhide(element); }
      });
    };
    preference.addEventListener("change", onPreferenceChange);
    main.addEventListener("focusin", onFocus);
    return () => {
      observer.disconnect();
      mutations.disconnect();
      animations.forEach((animation) => animation.cancel());
      hidden.forEach((element) => element.style.removeProperty("opacity"));
      hidden.clear();
      preference.removeEventListener("change", onPreferenceChange);
      main.removeEventListener("focusin", onFocus);
    };
  }, [pathname]);

  return null;
}

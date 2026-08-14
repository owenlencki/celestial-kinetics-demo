import { useEffect } from "react";

const imageRevealSelectors = [
  ".first-step__image",
  ".program-intro__image",
  ".kpcz-section__image",
  ".independent-story__image",
  ".base-callout__grid > div:first-child",
  ".mosaic-intro__image",
  ".mosaic-next__grid > div:first-child",
  ".event-archive__grid > div:first-child",
  ".archive-photo__grid > div:first-child",
  ".visit-section__image",
].join(",");

const contentRevealSelectors = [
  ".section-heading",
  ".first-step__grid > div:last-child",
  ".cadence-section__grid > div",
  ".program-intro__grid > div:not(.program-intro__image)",
  ".kpcz-section__grid > div:not(.kpcz-section__image)",
  ".faq-section__grid > div",
  ".fleet-intro__grid > div",
  ".about-story__grid > div",
  ".independent-story__grid > div:not(.independent-story__image)",
  ".base-callout__grid > div:not(:first-child)",
  ".mosaic-intro__grid > div:not(.mosaic-intro__image)",
  ".mosaic-next__grid > div:not(:first-child)",
  ".current-event__grid > div:first-child",
  ".event-archive__grid > div:not(:first-child)",
  ".archive-photo__grid > div:not(:first-child)",
  ".contact-form-section__grid > div",
  ".start-form-section__grid > div",
  ".visit-section__grid > div:not(.visit-section__image)",
  ".cta-section__inner > *",
  ".footer-grid > div",
  ".footer-bottom",
  ".archive-banner .container",
  ".archive-back",
].join(",");

const staggerGroupSelectors = [
  ".proof-bar__inner",
  ".facts-bar__inner",
  ".journey-grid",
  ".program-grid",
  ".specialty-grid",
  ".pathway-grid",
  ".process-grid",
  ".fleet-intro__points",
  ".principle-grid",
  ".team-grid",
  ".change-grid",
  ".comparison-table",
  ".speaker-pair",
  ".event-purpose__grid",
  ".archive-grid",
  ".contact-option-grid",
  ".reassurance-section__grid",
  ".icon-list",
  ".next-step-card ol",
  ".faq-list",
].join(",");

type MotionElement = HTMLElement & { dataset: DOMStringMap & { motion?: string; motionState?: string } };

function tagForReveal(element: MotionElement, kind: "rise" | "image" | "left" | "right", delay = 0) {
  if (element.dataset.motion) return;
  element.dataset.motion = kind;
  element.dataset.motionState = "waiting";
  element.style.setProperty("--motion-delay", `${delay}ms`);
}

/**
 * Progressive motion enhancement. It renders no DOM during SSR, so prerendered
 * pages remain stable and fully usable before JavaScript starts.
 */
export function MotionEnhancements() {
  useEffect(() => {
    const root = document.documentElement;
    const header = document.querySelector<HTMLElement>(".site-header");
    const heroVisual = document.querySelector<HTMLElement>(".page-hero__visual");
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let motionAllowed = !mediaQuery.matches;
    let frame = 0;

    const progress = document.createElement("div");
    const progressFill = document.createElement("span");
    progress.className = "motion-progress";
    progress.setAttribute("aria-hidden", "true");
    progress.append(progressFill);
    document.body.append(progress);

    const tagged = new Set<MotionElement>();
    const add = (element: Element, kind: "rise" | "image" | "left" | "right", delay = 0) => {
      const motionElement = element as MotionElement;
      tagForReveal(motionElement, kind, delay);
      tagged.add(motionElement);
    };

    document.querySelectorAll(imageRevealSelectors).forEach((element, index) => {
      add(element, index % 2 === 0 ? "left" : "right");
    });
    document.querySelectorAll(contentRevealSelectors).forEach((element) => add(element, "rise"));

    document.querySelectorAll(staggerGroupSelectors).forEach((group) => {
      Array.from(group.children).forEach((child, index) => add(child, "rise", Math.min(index * 75, 375)));
    });

    document.querySelectorAll<HTMLElement>(".fleet-item").forEach((item, index) => {
      const image = item.querySelector(".fleet-item__image");
      const copy = item.querySelector(".fleet-item__copy");
      if (image) add(image, index % 2 === 0 ? "left" : "right");
      if (copy) add(copy, index % 2 === 0 ? "right" : "left", 90);
    });

    // Keep anything already in the initial viewport steady during hydration.
    tagged.forEach((element) => {
      if (element.getBoundingClientRect().top < window.innerHeight * 0.92) {
        element.dataset.motionState = "visible";
      }
    });
    root.classList.add("motion-ready");
    root.classList.toggle("motion-reduced", mediaQuery.matches);

    let observer: IntersectionObserver | undefined;
    const startObserver = () => {
      observer?.disconnect();
      if (!motionAllowed) {
        tagged.forEach((element) => { element.dataset.motionState = "visible"; });
        return;
      }
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as MotionElement).dataset.motionState = "visible";
          observer?.unobserve(entry.target);
        });
      }, { rootMargin: "0px 0px -7% 0px", threshold: 0.08 });
      tagged.forEach((element) => {
        if (element.dataset.motionState !== "visible") observer?.observe(element);
      });
    };
    startObserver();

    const paintScrollState = () => {
      frame = 0;
      const scrollTop = window.scrollY;
      const scrollRange = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const ratio = Math.min(Math.max(scrollTop / scrollRange, 0), 1);
      progressFill.style.transform = `scaleX(${ratio})`;
      header?.classList.toggle("site-header--scrolled", scrollTop > 12);
      if (motionAllowed && heroVisual) {
        const maxDrift = window.innerWidth <= 860 ? 32 : 42;
        heroVisual.style.setProperty("--motion-scroll-y", `${Math.min(scrollTop * 0.075, maxDrift)}px`);
      }
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(paintScrollState);
    };
    paintScrollState();
    window.addEventListener("scroll", onScroll, { passive: true });

    let pointerFrame = 0;
    let pointerX = 0;
    let pointerY = 0;
    const paintPointer = () => {
      pointerFrame = 0;
      heroVisual?.style.setProperty("--motion-pointer-x", `${pointerX}px`);
      heroVisual?.style.setProperty("--motion-pointer-y", `${pointerY}px`);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!motionAllowed || event.pointerType === "touch" || !heroVisual) return;
      const bounds = heroVisual.getBoundingClientRect();
      pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 12;
      pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 10;
      if (!pointerFrame) pointerFrame = window.requestAnimationFrame(paintPointer);
    };
    const resetPointer = () => {
      pointerX = 0;
      pointerY = 0;
      if (!pointerFrame) pointerFrame = window.requestAnimationFrame(paintPointer);
    };
    heroVisual?.addEventListener("pointermove", onPointerMove, { passive: true });
    heroVisual?.addEventListener("pointerleave", resetPointer);

    const onMotionPreferenceChange = (event: MediaQueryListEvent) => {
      motionAllowed = !event.matches;
      root.classList.toggle("motion-reduced", event.matches);
      if (event.matches) {
        heroVisual?.style.removeProperty("--motion-scroll-y");
        heroVisual?.style.removeProperty("--motion-pointer-x");
        heroVisual?.style.removeProperty("--motion-pointer-y");
      }
      startObserver();
    };
    mediaQuery.addEventListener("change", onMotionPreferenceChange);

    return () => {
      observer?.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      if (pointerFrame) window.cancelAnimationFrame(pointerFrame);
      window.removeEventListener("scroll", onScroll);
      heroVisual?.removeEventListener("pointermove", onPointerMove);
      heroVisual?.removeEventListener("pointerleave", resetPointer);
      mediaQuery.removeEventListener("change", onMotionPreferenceChange);
      root.classList.remove("motion-ready", "motion-reduced");
      header?.classList.remove("site-header--scrolled");
      progress.remove();
      tagged.forEach((element) => {
        delete element.dataset.motion;
        delete element.dataset.motionState;
        element.style.removeProperty("--motion-delay");
      });
    };
  }, []);

  return null;
}

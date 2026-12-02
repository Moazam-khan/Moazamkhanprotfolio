"use client";

import type { Locale } from "@/lib/locales";
import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MotionLayer } from "./MotionLayer";

const MotionContext = createContext(false);
export function useMotionEnabled() {
  return useContext(MotionContext);
}

const AmbientContext = createContext(false);
/**
 * True once the page has loaded and the browser has been idle. Continuous,
 * decorative motion (orbits, halos, particles) waits for this so it never
 * competes with loading, hydration or the first interaction.
 */
export function useAmbientReady() {
  return useContext(AmbientContext);
}

const ambientSelector = ".hero,.architecture-visual,.contact-content";
const ambientSettleMs = 1200;

export function MotionProvider({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: Locale;
}) {
  const pathname = usePathname();
  const arabic = locale === "ar";
  // null until the stored preference is read. The inline head script has
  // already applied it to <html>, so nothing is written before then.
  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [reduced, setReduced] = useState(false);
  const [ambientReady, setAmbientReady] = useState(false);

  // Wait for the load event, a short settle period and an idle slot.
  useEffect(() => {
    let timer = 0;
    let idle = 0;
    function arm() {
      timer = window.setTimeout(() => {
        if ("requestIdleCallback" in window)
          idle = window.requestIdleCallback(() => setAmbientReady(true), {
            timeout: 2000,
          });
        else setAmbientReady(true);
      }, ambientSettleMs);
    }
    if (document.readyState === "complete") arm();
    else window.addEventListener("load", arm, { once: true });
    return () => {
      window.removeEventListener("load", arm);
      window.clearTimeout(timer);
      if (idle) window.cancelIdleCallback(idle);
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      setReduced(media.matches);
      let preference: string | null = null;
      try {
        preference = localStorage.getItem("mk-motion");
      } catch {
        /* Storage may be unavailable. */
      }
      setEnabled(
        !media.matches && (preference === "on" || preference !== "off"),
      );
    }
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (enabled === null) return;
    document.documentElement.dataset.motion = enabled ? "on" : "off";
  }, [enabled]);

  useEffect(() => {
    if (
      !enabled ||
      !("IntersectionObserver" in window) ||
      !("animate" in Element.prototype)
    )
      return;
    const animations = new Set<Animation>();
    const seen = new WeakSet<Element>();
    const pending = new Set<Element>();
    const ease = "cubic-bezier(0.22, 1, 0.36, 1)";
    const revealSelector =
      "[data-reveal],.section-label,.expertise-item,.foundation-grid > *, .prose > *, .case-chapters section,.more-work > a,.about-photo,.case-image,.project-image img";

    function play(
      element: Element,
      frames: Keyframe[],
      options: KeyframeAnimationOptions,
    ) {
      const animation = element.animate(frames, options);
      animations.add(animation);
      animation.finished.then(
        () => animations.delete(animation),
        () => animations.delete(animation),
      );
    }

    // Opacity and transform only: both stay on the compositor, so reveals never
    // add layout or paint work while the page is scrolling.
    function reveal(element: Element) {
      if (element.matches(".project-image img,.about-photo,.case-image")) {
        play(
          element,
          [
            { clipPath: "inset(0 0 14% 0 round 12px)", opacity: 0.35 },
            { clipPath: "inset(0 0 0% 0 round 12px)", opacity: 1 },
          ],
          { duration: 1050, easing: ease, fill: "backwards" },
        );
        return;
      }
      const siblings = element.parentElement?.querySelectorAll(
        ":scope > :is(" + revealSelector + ")",
      );
      const index = siblings ? Array.from(siblings).indexOf(element) : 0;
      play(
        element,
        [
          { opacity: 0, transform: "translate3d(0, 18px, 0)" },
          { opacity: 1, transform: "translate3d(0, 0, 0)" },
        ],
        {
          duration: 760,
          delay: Math.min(Math.max(index, 0) * 65, 180),
          easing: ease,
          fill: "backwards",
        },
      );
      if (element.matches(".section-heading")) {
        element.querySelectorAll(".heading-line").forEach((line, lineIndex) => {
          play(
            line,
            [
              { opacity: 0, transform: "translate3d(0, 18px, 0)" },
              { opacity: 1, transform: "translate3d(0, 0, 0)" },
            ],
            {
              duration: 850,
              delay: 90 + lineIndex * 120,
              easing: ease,
              fill: "backwards",
            },
          );
        });
      }
    }

    // Content below the fold is held hidden before it scrolls into view, so it
    // never shows, vanishes and fades back in. Content already on screen when
    // the page loads is left alone instead of flickering.
    const reveals = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || seen.has(entry.target)) continue;
          seen.add(entry.target);
          pending.delete(entry.target);
          reveals.unobserve(entry.target);
          entry.target.removeAttribute("data-reveal-pending");
          reveal(entry.target);
        }
      },
      { threshold: 0, rootMargin: "0px 0px -8% 0px" },
    );

    function observe(root: Element, animateVisible: boolean) {
      const targets = [
        ...(root.matches(revealSelector) ? [root] : []),
        ...Array.from(root.querySelectorAll(revealSelector)),
      ].filter((element) => !seen.has(element) && !pending.has(element));
      // Read every position first, then write, to avoid forced reflows.
      const fold = window.innerHeight * 0.92;
      const tops = targets.map((element) => {
        const box = element.getBoundingClientRect();
        return box.width || box.height ? box.top : -1;
      });
      targets.forEach((element, index) => {
        if (tops[index] < fold) {
          seen.add(element);
          if (animateVisible && tops[index] >= 0) reveal(element);
          return;
        }
        pending.add(element);
        element.setAttribute("data-reveal-pending", "");
        reveals.observe(element);
      });
    }
    observe(document.body, false);
    function syncVisibility() {
      document.documentElement.dataset.pageVisible = String(!document.hidden);
    }
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);

    // The hero and page-intro entrances run in CSS from the first paint
    // (see polish.css), so they cannot flash before JavaScript loads.

    // Register project cards mounted by filters and content mounted after navigation.
    const mutations = new MutationObserver((records) => {
      records.forEach((record) =>
        record.addedNodes.forEach((node) => {
          if (node instanceof Element) observe(node, true);
        }),
      );
    });
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => {
      document.removeEventListener("visibilitychange", syncVisibility);
      delete document.documentElement.dataset.pageVisible;
      reveals.disconnect();
      mutations.disconnect();
      animations.forEach((animation) => animation.cancel());
      pending.forEach((element) =>
        element.removeAttribute("data-reveal-pending"),
      );
    };
  }, [enabled, pathname]);

  // Ambient scenes only run while on screen, and only once the page is ready.
  // CSS keeps their animations paused until data-ambient-active="true".
  useEffect(() => {
    if (!enabled || !ambientReady || !("IntersectionObserver" in window))
      return;
    const scenes = new Set<HTMLElement>();
    const ambient = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        (entry.target as HTMLElement).dataset.ambientActive = String(
          entry.isIntersecting,
        );
      });
    });
    function watch(root: Element) {
      [
        ...(root.matches(ambientSelector) ? [root] : []),
        ...Array.from(root.querySelectorAll(ambientSelector)),
      ].forEach((element) => {
        if (scenes.has(element as HTMLElement)) return;
        scenes.add(element as HTMLElement);
        ambient.observe(element);
      });
    }
    watch(document.body);
    const mutations = new MutationObserver((records) => {
      records.forEach((record) =>
        record.addedNodes.forEach((node) => {
          if (node instanceof Element) watch(node);
        }),
      );
    });
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => {
      ambient.disconnect();
      mutations.disconnect();
      scenes.forEach((element) => {
        delete element.dataset.ambientActive;
      });
    };
  }, [enabled, ambientReady, pathname]);

  function toggle() {
    const next = !(enabled ?? true);
    try {
      localStorage.setItem("mk-motion", next ? "on" : "off");
    } catch {
      /* The control still works without persistence. */
    }
    setEnabled(next);
  }

  return (
    <MotionContext.Provider value={enabled === true}>
      <AmbientContext.Provider value={ambientReady}>
        <MotionLayer enabled={enabled === true} />
        {children}
      </AmbientContext.Provider>
      <button
        className="motion-toggle"
        onClick={toggle}
        disabled={reduced}
        title={
          reduced
            ? arabic
              ? "تتبع الحركة إعداد تقليل الحركة في جهازك"
              : "Animations follow your system’s reduced-motion preference"
            : undefined
        }
        aria-pressed={enabled !== false}
        aria-label={
          reduced
            ? arabic
              ? "الحركة معطّلة حسب إعدادات الجهاز"
              : "Animations disabled by system preference"
            : enabled !== false
              ? arabic
                ? "إيقاف الحركة"
                : "Pause animations"
              : arabic
                ? "تشغيل الحركة"
                : "Enable animations"
        }
      >
        <span aria-hidden="true">{enabled !== false ? "Ⅱ" : "▷"}</span>{" "}
        {arabic
          ? enabled !== false
            ? "الحركة مفعّلة"
            : "الحركة متوقفة"
          : enabled !== false
            ? "Motion on"
            : "Motion off"}
      </button>
    </MotionContext.Provider>
  );
}

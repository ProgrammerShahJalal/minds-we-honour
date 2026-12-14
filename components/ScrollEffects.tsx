"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.js = "true";

    return () => {
      delete root.dataset.js;
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const backToTopLink = document.querySelector<HTMLElement>(
      ".footer-back-to-top",
    );
    root.dataset.js = "true";

    const updateBackToTopVisibility = () => {
      backToTopLink?.classList.toggle("is-visible", window.scrollY > 160);
    };

    updateBackToTopVisibility();
    window.addEventListener("scroll", updateBackToTopVisibility, {
      passive: true,
    });

    let lenis: import("lenis").default | null = null;
    let rafId = 0;

    const getOffset = () => 88;

    const onAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || href === "#") return;
      const element = document.querySelector(href);
      if (!(element instanceof HTMLElement)) return;

      event.preventDefault();
      const top = element.getBoundingClientRect().top + window.scrollY - getOffset();

      if (lenis && !reduceMotion.matches) {
        lenis.scrollTo(Math.max(top, 0));
      } else {
        window.scrollTo({
          top: Math.max(top, 0),
          behavior: reduceMotion.matches ? "auto" : "smooth",
        });
      }

      window.history.pushState(null, "", href);
    };

    document.addEventListener("click", onAnchorClick);

    const revealElements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    ).filter((element) => !(element.dataset.revealed === "true" && element.isConnected));
    const revealAnimations: Animation[] = [];

    if (reduceMotion.matches) {
      return () => {
        document.removeEventListener("click", onAnchorClick);
        window.removeEventListener("scroll", updateBackToTopVisibility);
      };
    }

    let cancelled = false;

    (async () => {
      const { default: Lenis } = await import("lenis");
      if (cancelled) return;

      lenis = new Lenis({
        duration: 1.1,
        smoothWheel: true,
        touchMultiplier: 1,
      });

      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };

      rafId = window.requestAnimationFrame(raf);
    })();

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const element = entry.target as HTMLElement;
            const startTransform =
              element.dataset.reveal === "photo"
                ? "scale(1.04)"
                : "translateY(18px)";
            const delay = Number.parseFloat(
              getComputedStyle(element).getPropertyValue("--reveal-delay"),
            );
            const animation = element.animate(
              [
                { opacity: 0, transform: startTransform },
                { opacity: 1, transform: "translateY(0) scale(1)" },
              ],
              {
                duration: 700,
                easing: "ease-out",
                delay: Number.isFinite(delay) ? delay : 0,
                fill: "forwards",
              },
            );
            element.dataset.revealed = "true";
            revealAnimations.push(animation);
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );

    revealElements.forEach((element) => revealObserver.observe(element));

    const glowCards = Array.from(
      document.querySelectorAll<HTMLElement>("[data-glow-card]"),
    );

    const onPointerMove = (event: PointerEvent) => {
      const card = event.currentTarget as HTMLElement;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    };

    const onPointerLeave = (event: PointerEvent) => {
      const card = event.currentTarget as HTMLElement;
      card.style.removeProperty("--mx");
      card.style.removeProperty("--my");
    };

    glowCards.forEach((card) => {
      card.addEventListener("pointermove", onPointerMove);
      card.addEventListener("pointerleave", onPointerLeave);
    });

    const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    let centerObserver: IntersectionObserver | null = null;

    if (isTouch) {
      centerObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            entry.target.classList.toggle("is-center", entry.isIntersecting);
          });
        },
        { rootMargin: "-35% 0px -35% 0px", threshold: 0 },
      );
      glowCards.forEach((card) => centerObserver?.observe(card));
    }

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      lenis?.destroy();
      revealObserver.disconnect();
      revealAnimations.forEach((animation) => {
        const target = (animation.effect as KeyframeEffect | null)?.target;
        if (!(target instanceof Element) || !target.isConnected) {
          animation.cancel();
        }
      });
      centerObserver?.disconnect();
      glowCards.forEach((card) => {
        card.removeEventListener("pointermove", onPointerMove);
        card.removeEventListener("pointerleave", onPointerLeave);
      });
      document.removeEventListener("click", onAnchorClick);
      window.removeEventListener("scroll", updateBackToTopVisibility);
    };
  }, [pathname]);

  return null;
}

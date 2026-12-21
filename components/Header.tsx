"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#format", label: "Format" },
  { href: "/#guests", label: "Guests" },
  { href: "/#host", label: "Host" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [topMobileOpen, setTopMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [darkHeader, setDarkHeader] = useState(false);
  const [fireHeader, setFireHeader] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const topPanelRef = useRef<HTMLDivElement>(null);
  const topMenuButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const updateScrolledState = () => {
      const isScrolled = sentinel.getBoundingClientRect().top <= 0;
      setScrolled(isScrolled);
      if (!isScrolled) {
        setMobileOpen(false);
      } else {
        setTopMobileOpen(false);
      }
    };

    updateScrolledState();
    window.addEventListener("scroll", updateScrolledState, { passive: true });
    window.addEventListener("resize", updateScrolledState);

    return () => {
      window.removeEventListener("scroll", updateScrolledState);
      window.removeEventListener("resize", updateScrolledState);
    };
  }, []);

  useEffect(() => {
    const sections = ["about", "future-guests", "contact"]
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (sections.length === 0) {
      setDarkHeader(false);
      setFireHeader(false);
      return;
    }

    let observer: IntersectionObserver | null = null;
    const intersectingSections = new Map<HTMLElement, boolean>();

    const observeAtFloatingHeaderCenter = () => {
      observer?.disconnect();

      const bar = document.querySelector<HTMLElement>(".floating-glass-bar");
      const centerY = bar
        ? bar.getBoundingClientRect().top + bar.getBoundingClientRect().height / 2
        : 40;
      const topInset = Math.max(0, Math.round(centerY));
      const bottomInset = Math.max(
        0,
        Math.round(window.innerHeight - centerY - 1),
      );

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            intersectingSections.set(
              entry.target as HTMLElement,
              entry.isIntersecting,
            );
          });
          setDarkHeader(
            [...intersectingSections.values()].some(Boolean),
          );
          const aboutSection = sections.find(
            (section) => section.id === "about",
          );
          setFireHeader(
            Boolean(aboutSection && intersectingSections.get(aboutSection)),
          );
        },
        {
          rootMargin: `-${topInset}px 0px -${bottomInset}px 0px`,
          threshold: 0,
        },
      );

      sections.forEach((section) => observer?.observe(section));
    };

    observeAtFloatingHeaderCenter();
    window.addEventListener("resize", observeAtFloatingHeaderCenter);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", observeAtFloatingHeaderCenter);
    };
  }, [pathname]);

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.href.slice(2));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) {
      setActiveSection("");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const handleDesktopChange = () => {
      if (desktopQuery.matches) {
        setMobileOpen(false);
      }
    };

    desktopQuery.addEventListener("change", handleDesktopChange);
    return () => desktopQuery.removeEventListener("change", handleDesktopChange);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        panelRef.current?.contains(target) ||
        menuButtonRef.current?.contains(target)
      ) {
        return;
      }
      setMobileOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!topMobileOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        topPanelRef.current?.contains(target) ||
        topMenuButtonRef.current?.contains(target)
      ) {
        return;
      }
      setTopMobileOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setTopMobileOpen(false);
        topMenuButtonRef.current?.focus({ preventScroll: true });
      }
    };

    const lgQuery = window.matchMedia("(min-width: 1024px)");
    const handleLgChange = () => {
      if (lgQuery.matches) setTopMobileOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    lgQuery.addEventListener("change", handleLgChange);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      lgQuery.removeEventListener("change", handleLgChange);
    };
  }, [topMobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      wasOpenRef.current = true;
      const frame = window.requestAnimationFrame(() => {
        panelRef.current
          ?.querySelector<HTMLElement>("a, button")
          ?.focus({ preventScroll: true });
      });
      return () => window.cancelAnimationFrame(frame);
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      menuButtonRef.current?.focus({ preventScroll: true });
    }
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;

    const panel = panelRef.current;
    if (!panel) return;

    const viewportHeight = window.visualViewport?.height ?? window.innerHeight;
    const panelBottom = panel.getBoundingClientRect().bottom;
    const panelNeedsScroll = panel.scrollHeight > panel.clientHeight;

    if (panelBottom <= viewportHeight && !panelNeedsScroll) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  const navLinkClass = (href: string) => {
    const isActive = activeSection === href.slice(2);
    const linkColor = darkHeader
      ? "text-white/80 hover:text-white"
      : "text-[#16302a]/78 hover:text-[#16302a]";
    const underlineColor = fireHeader
      ? "after:bg-[#e3b341]"
      : darkHeader
        ? "after:bg-[#f2d38a]"
        : "after:bg-[#0b6b4f]";
    return [
      "relative inline-flex min-h-11 items-center text-sm font-medium",
      linkColor,
      "after:absolute after:bottom-2 after:left-0 after:h-px after:w-full after:transition-opacity after:duration-200",
      underlineColor,
      isActive ? "after:opacity-100" : "after:opacity-0",
    ].join(" ");
  };

  const mobileNavLinkClass = (href: string) => {
    const isActive = activeSection === href.slice(2);
    const linkColor = darkHeader
      ? "text-white hover:bg-white/10"
      : "text-[#16302a]/78 hover:bg-white/45 hover:text-[#16302a]";
    return [
      "relative flex min-h-12 items-center whitespace-nowrap px-4 text-base font-medium",
      linkColor,
      isActive ? "font-semibold" : "",
    ].join(" ");
  };

  return (
    <>
      <header className="relative z-[70] border-b border-[#06231c]/8 bg-[#f7f3e8]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2.5 sm:gap-6 sm:px-6 lg:px-8">
          <Link href="/" className="group shrink-0" aria-label="Minds We Honour home">
            <Image
              src="/logo.svg"
              alt="Minds We Honour, conversations by Shah Jalal"
              width={270}
              height={72}
              priority
              className="h-12 w-auto sm:h-14 lg:h-16"
            />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#16302a]/78 transition-colors duration-200 hover:text-[#16302a]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="orbit-button orbit-button--premium max-sm:hidden"
            >
              <span className="orbit-button-label">Suggest a Guest</span>
            </a>
            <button
              ref={topMenuButtonRef}
              type="button"
              aria-label={topMobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={topMobileOpen}
              aria-controls="top-mobile-menu"
              onClick={() => setTopMobileOpen((open) => !open)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] border border-[#06231c]/12 text-[#16302a] transition-colors duration-200 hover:bg-white/50 lg:hidden"
            >
              <svg
                aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              >
                {topMobileOpen ? (
                  <path d="M6 6l12 12M18 6 6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        <div
          id="top-mobile-menu"
          ref={topPanelRef}
          className={[
            "floating-glass-bar absolute left-3 right-3 top-[calc(100%+0.625rem)] z-[70] max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain rounded-2xl border border-[#06231c]/10 p-2 shadow-[0_8px_30px_rgba(6,35,28,0.10)] lg:hidden",
            "transition-[opacity,transform] duration-[180ms] ease-out motion-reduce:transition-none",
            topMobileOpen
              ? "translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-2 opacity-0",
          ].join(" ")}
          aria-hidden={!topMobileOpen}
          inert={!topMobileOpen ? true : undefined}
        >
          <nav
            aria-label="Mobile"
            className="flex flex-col divide-y divide-[#06231c]/10"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(2);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative flex min-h-12 items-center whitespace-nowrap px-4 text-base font-medium text-[#16302a]/78 hover:bg-white/45 hover:text-[#16302a] ${
                    isActive ? "font-semibold" : ""
                  }`}
                  onClick={() => setTopMobileOpen(false)}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-1/2 h-5 w-[2px] -translate-y-1/2 rounded-full bg-[#0b6b4f]"
                    />
                  )}
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
          <div className="px-1 pb-1 pt-3">
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="orbit-button orbit-button--premium"
              onClick={() => setTopMobileOpen(false)}
            >
              <span className="orbit-button-label">Suggest a Guest</span>
            </a>
          </div>
        </div>
      </header>

      <div ref={sentinelRef} aria-hidden="true" className="h-0 w-full" />

      <div
        className={[
          "fixed left-1/2 z-[60] w-[calc(100%-1.5rem)] -translate-x-1/2 px-0 md:max-w-fit",
          darkHeader ? "dark-glass" : "",
          "transition-[opacity,transform] duration-200 ease-out",
          "motion-reduce:transition-none",
          scrolled
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-3 opacity-0",
        ].join(" ")}
        style={{ top: "calc(env(safe-area-inset-top, 0px) + 12px)" }}
        aria-hidden={!scrolled}
        inert={!scrolled ? true : undefined}
      >
        <div
          className={`floating-glass-bar relative mx-auto flex h-[52px] items-center gap-2 rounded-2xl border px-2.5 shadow-[0_8px_30px_rgba(6,35,28,0.10)] sm:gap-5 sm:px-3 md:h-14 ${
            darkHeader ? "border-white/15" : "border-[#06231c]/10"
          }`}
          data-dark={darkHeader}
        >
          <a
            href="#"
            aria-label="Minds We Honour"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] md:h-12 md:w-12"
            onClick={(event) => {
              event.preventDefault();
              setMobileOpen(false);
              const reduceMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)",
              ).matches;
              window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
            }}
          >
            <Image
              src="/favicon.svg"
              alt=""
              width={44}
              height={44}
              className="h-10 w-10 md:h-11 md:w-11"
              aria-hidden="true"
            />
          </a>

          <nav aria-label="Primary floating" className="hidden items-center gap-5 md:flex">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={navLinkClass(link.href)}>
                {link.label}
                {activeSection === link.href.slice(2) && <span className="sr-only">(current section)</span>}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={`orbit-button orbit-button--premium max-md:hidden ${
                darkHeader ? "orbit-button--light" : ""
              }`}
            >
              <span className="orbit-button-label px-4 text-[0.8125rem]">
                Suggest a Guest
              </span>
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="floating-mobile-menu"
              onClick={() => setMobileOpen((open) => !open)}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-[12px] border transition-colors duration-200 hover:bg-white/50 md:hidden ${
                darkHeader
                  ? "border-white/20 text-white hover:bg-white/10"
                  : "border-[#06231c]/12 text-[#16302a]"
              }`}
            >
              <svg
                aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              >
                {mobileOpen ? (
                  <path d="M6 6l12 12M18 6 6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        <div
          id="floating-mobile-menu"
          ref={panelRef}
          className={[
            "floating-glass-bar absolute left-0 right-0 top-[calc(100%+0.625rem)] max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain rounded-2xl border p-2 shadow-[0_8px_30px_rgba(6,35,28,0.10)] md:hidden",
            darkHeader ? "border-white/15" : "border-[#06231c]/10",
            "transition-[opacity,transform] duration-[180ms] ease-out motion-reduce:transition-none",
            mobileOpen && scrolled
              ? "translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-2 opacity-0",
          ].join(" ")}
          aria-hidden={!mobileOpen || !scrolled}
          data-dark={darkHeader}
          inert={!mobileOpen || !scrolled ? true : undefined}
        >
          <nav
            aria-label="Mobile floating"
            className="flex flex-col divide-y divide-[#06231c]/10"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(2);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={mobileNavLinkClass(link.href)}
                  onClick={() => setMobileOpen(false)}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-1/2 h-5 w-[2px] -translate-y-1/2 rounded-full bg-[#0b6b4f]"
                    />
                  )}
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
          <div className="px-1 pb-1 pt-3">
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="orbit-button orbit-button--premium"
              onClick={() => setMobileOpen(false)}
            >
              <span className="orbit-button-label">Suggest a Guest</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

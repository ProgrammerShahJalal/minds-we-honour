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
  const [activeSection, setActiveSection] = useState("");
  const [darkHeader, setDarkHeader] = useState(false);
  const [fireHeader, setFireHeader] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const updateScrolledState = () => {
      const isScrolled = sentinel.getBoundingClientRect().top <= 0;
      setScrolled(isScrolled);
      if (!isScrolled) {
        setMobileOpen(false);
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
      : "text-[#223038]/78 hover:text-[#223038]";
    const underlineColor = fireHeader
      ? "after:bg-[#FFB347]"
      : darkHeader
        ? "after:bg-[#FFD93D]"
        : "after:bg-[#0B98FF]";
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
      : "text-[#223038]/78 hover:bg-white/45 hover:text-[#223038]";
    return [
      "relative flex min-h-12 items-center whitespace-nowrap px-4 text-base font-medium",
      linkColor,
      isActive ? "font-semibold" : "",
    ].join(" ");
  };

  return (
    <>
      <header className="border-b border-[#223038]/8 bg-[#F5F5F5]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="group shrink-0" aria-label="Minds We Honour home">
            <Image
              src="/logo.svg"
              alt="Minds We Honour, conversations by Shah Jalal"
              width={270}
              height={72}
              priority
              className="h-10 w-auto sm:h-12"
            />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#223038]/78 transition-colors duration-200 hover:text-[#223038]"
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
              className="hidden min-h-11 items-center justify-center rounded-full bg-[#223038] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#31444f] sm:inline-flex"
            >
              Suggest a Guest
            </a>
            <details className="group relative lg:hidden">
              <summary className="flex min-h-11 min-w-11 cursor-pointer list-none items-center justify-center rounded-full border border-[#223038]/15 text-[#223038] transition-colors duration-200 hover:border-[#223038]/30 hover:bg-white [&::-webkit-details-marker]:hidden">
                <span className="sr-only">Open menu</span>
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
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              </summary>
              <div className="absolute right-0 top-[calc(100%+0.75rem)] w-56 rounded-2xl border border-[#223038]/10 bg-white p-3 shadow-[0_12px_40px_rgba(34,48,56,0.08)]">
                <nav aria-label="Mobile" className="flex flex-col">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`rounded-lg px-3 py-3 text-sm font-medium ${
                        darkHeader
                          ? "text-white/85 hover:bg-white/10 hover:text-white"
                          : "text-[#223038]/80 hover:bg-[#F5F5F5] hover:text-[#223038]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <a
                    href={site.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-2 inline-flex min-h-11 items-center justify-center rounded-full px-4 py-2.5 text-sm font-medium sm:hidden ${
                      darkHeader
                        ? "bg-white text-[#050B1A] hover:bg-[#F3EFFF]"
                        : "bg-[#223038] text-white hover:bg-[#31444f]"
                    }`}
                  >
                    Suggest a Guest
                  </a>
                </nav>
              </div>
            </details>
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
          className={`floating-glass-bar relative mx-auto flex h-[52px] items-center gap-2 rounded-2xl border px-2.5 shadow-[0_8px_30px_rgba(34,48,56,0.10)] sm:gap-5 sm:px-3 md:h-14 ${
            darkHeader ? "border-white/15" : "border-[#223038]/10"
          }`}
          data-dark={darkHeader}
        >
          <a
            href="#"
            aria-label="Minds We Honour"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px]"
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
              width={36}
              height={36}
              className="h-9 w-9"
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
              className={`hidden min-h-11 items-center justify-center rounded-full px-4 py-2 text-[0.8125rem] font-medium md:inline-flex ${
                darkHeader
                  ? "bg-white text-[#050B1A] hover:bg-[#F3EFFF]"
                  : "bg-[#223038] text-white hover:bg-[#31444f]"
              }`}
            >
              Suggest a Guest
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
                  : "border-[#223038]/12 text-[#223038]"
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
            "floating-glass-bar absolute left-0 right-0 top-[calc(100%+0.625rem)] max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain rounded-2xl border p-2 shadow-[0_8px_30px_rgba(34,48,56,0.10)] md:hidden",
            darkHeader ? "border-white/15" : "border-[#223038]/10",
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
            className="flex flex-col divide-y divide-[#223038]/10"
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
                      className="absolute left-0 top-1/2 h-5 w-[2px] -translate-y-1/2 rounded-full bg-[#0B98FF]"
                    />
                  )}
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
          <div className="px-1 pb-1 pt-3">
            <a
              href={site.mailto}
              className="orbit-button"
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

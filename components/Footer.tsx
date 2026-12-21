"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa6";
import type { IconType } from "react-icons";
import { ArrowUp } from "lucide-react";
import { CurrentYear } from "@/components/CurrentYear";
import { SilkBackground } from "@/components/SilkBackground";
import Image from "next/image";

const linkedinItems = [
  { label: "Minds We Honour", ariaLabel: "Minds We Honour on LinkedIn", href: site.socials.linkedinPage },
  { label: "Md Shah Jalal", ariaLabel: "Md Shah Jalal on LinkedIn", href: site.socials.linkedin },
];

const socialItems: { label: string; href: string | null | undefined; Icon: IconType }[] = [
  { label: "Facebook", href: site.socials.facebook, Icon: FaFacebookF },
  { label: "Instagram", href: site.socials.instagram, Icon: FaInstagram },
  { label: "YouTube", href: site.socials.youtube, Icon: FaYoutube },
];

const footerLinks = [
  { label: "About", href: "/#about" },
  { label: "Format", href: "/#format" },
  { label: "Guests", href: "/#guests" },
  { label: "Host", href: "/#host" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      setShowBackToTop(window.scrollY > 600);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="signature-footer">
      <SilkBackground seed={6} />
      <div className="signature-footer-main">
        <div className="footer-large-logo" data-reveal="text">
          <Image
            src="/logo-light.svg"
            alt="Minds We Honour, conversations by Md Shah Jalal"
            width={900}
            height={240}
            sizes="(min-width: 1024px) 896px, 100vw"
            className="h-auto w-full"
          />
        </div>

        <p className="footer-byline">Conversations by Md Shah Jalal</p>
        <p className="footer-tagline">{site.headline}</p>

        <nav className="footer-nav" aria-label="Footer navigation">
          {footerLinks.map(({ label, href }) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
        </nav>

        <ul className="footer-linkedin-list" aria-label="LinkedIn links">
          {linkedinItems.map(({ label, ariaLabel, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-linkedin-button"
                aria-label={ariaLabel}
                title={ariaLabel}
              >
                <FaLinkedinIn size={18} aria-hidden="true" />
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>

        <ul className="footer-social-list" aria-label="Social links">
          {socialItems.map(({ label, href, Icon }) => (
            <li key={label}>
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-button"
                  aria-label={label}
                  title={label}
                >
                  <Icon size={20} aria-hidden="true" />
                </a>
              ) : (
                <span
                  className="footer-social-button is-coming-soon"
                  aria-label={`${label}, coming soon`}
                  aria-disabled="true"
                  title="Coming soon"
                >
                  <Icon size={20} aria-hidden="true" />
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="signature-footer-bottom">
        <p>&copy; <CurrentYear /> {site.name}</p>
        <p className="footer-legal-links">
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms and Conditions</a>
        </p>
        <p>
          Built by{" "}
          <a href="https://shah-jalal.netlify.app" target="_blank" rel="noopener noreferrer">
            Md Shah Jalal
          </a>
        </p>
      </div>

      <button
        type="button"
        className={`footer-back-to-top${showBackToTop ? " is-visible" : ""}`}
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
        tabIndex={showBackToTop ? 0 : -1}
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>
    </footer>
  );
}

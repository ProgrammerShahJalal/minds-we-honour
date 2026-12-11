import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#format", label: "Format" },
  { href: "#guests", label: "Guests" },
  { href: "#host", label: "Host" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#223038]/8 bg-[#F5F5F5]/92 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group shrink-0" aria-label="Minds We Honour home">
          <Image
            src="/logo.svg"
            alt="Minds We Honour, conversations by Shah Jalal"
            width={195}
            height={52}
            priority
            className="h-11 w-auto sm:h-[3.25rem]"
          />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#223038]/78 transition-colors duration-200 hover:text-[#223038]"
            >
              {link.label}
            </a>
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
                  <a
                    key={link.href}
                    href={link.href}
                    className="rounded-lg px-3 py-3 text-sm font-medium text-[#223038]/80 transition-colors duration-200 hover:bg-[#F5F5F5] hover:text-[#223038]"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-11 items-center justify-center rounded-full bg-[#223038] px-4 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#31444f] sm:hidden"
                >
                  Suggest a Guest
                </a>
              </nav>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

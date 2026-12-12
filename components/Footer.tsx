import { site } from "@/data/site";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa6";

const socialItems = [
  { label: "LinkedIn", href: site.socials.linkedin, Icon: FaLinkedinIn },
  { label: "Facebook", href: site.socials.facebook, Icon: FaFacebookF },
  { label: "Instagram", href: site.socials.instagram, Icon: FaInstagram },
  { label: "YouTube", href: site.socials.youtube, Icon: FaYoutube },
];

export function Footer() {
  return (
    <footer className="border-t border-[#223038]/10 px-5 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-2xl font-semibold tracking-[-0.04em] text-[#223038]">
            {site.name}
          </p>
          <p className="mt-2 text-sm font-medium text-[#223038]/68">
            {site.tagline}
          </p>
          <p className="mt-5 text-base text-[#223038]/72">
            {site.headline}
          </p>
        </div>

        <div className="lg:text-right">
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[#223038]/50">
            Follow the Social Handles
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-3 lg:justify-end">
            {socialItems.map(({ label, href, Icon }) => (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-link"
                  >
                    <Icon size={20} aria-hidden="true" />
                    <span>{label}</span>
                  </a>
                ) : (
                  <span className="text-sm text-[#223038]/42">
                    {label}{" "}
                    <span className="text-[0.72rem]">(coming soon)</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-[#223038]/52">
            &copy; 2026 {site.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { SilkBackground } from "@/components/SilkBackground";

export const metadata: Metadata = {
  title: "Page not found | Minds We Honour",
  description:
    "The page you are looking for could not be found. Return to the Minds We Honour home page.",
};

export default function NotFound() {
  return (
    <main id="main-content" className="not-found-page">
      <div className="not-found-card">
        <SilkBackground seed={7} />
        <p className="section-label">Page not found</p>
        <p className="not-found-code" aria-hidden="true">
          404
        </p>
        <h1 className="not-found-title">This page could not be found.</h1>
        <p className="not-found-text">
          The link may have moved, or the address may have a small mistake.
          The conversations are still here, and you are very welcome to
          explore them.
        </p>
        <div className="not-found-actions">
          <Link href="/" className="orbit-button not-found-orbit-button">
            <span className="orbit-button-label">Back to home</span>
          </Link>
          <Link href="/#contact" className="not-found-secondary-link">
            Suggest a Guest
          </Link>
        </div>
      </div>
    </main>
  );
}

"use client";

import { useEffect, useRef, type ReactNode } from "react";

type MagneticLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
  target?: string;
  rel?: string;
};

export function MagneticLink({
  href,
  className,
  children,
  target,
  rel,
}: MagneticLinkProps) {
  const ref = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reduceMotion.matches) return;

    let frame = 0;

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;

      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        element.style.transform = `translate3d(${x * 6}px, ${y * 5}px, 0)`;
      });
    };

    const onPointerLeave = () => {
      window.cancelAnimationFrame(frame);
      element.style.transform = "";
    };

    element.addEventListener("pointermove", onPointerMove);
    element.addEventListener("pointerleave", onPointerLeave);

    return () => {
      window.cancelAnimationFrame(frame);
      element.removeEventListener("pointermove", onPointerMove);
      element.removeEventListener("pointerleave", onPointerLeave);
      element.style.transform = "";
    };
  }, []);

  return (
    <a
      ref={ref}
      href={href}
      target={target}
      rel={rel}
      className={`magnetic-link ${className || ""}`.trim()}
    >
      {children}
    </a>
  );
}

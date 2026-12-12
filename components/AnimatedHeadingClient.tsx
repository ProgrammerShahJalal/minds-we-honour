"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type AnimatedHeadingClientProps = {
  as: "h1" | "h2";
  className?: string;
  children: ReactNode;
  immediate?: boolean;
  id?: string;
  label: string;
  underlineDelay: number;
};

export function AnimatedHeadingClient({
  as: Tag,
  className,
  children,
  immediate = false,
  id,
  label,
  underlineDelay,
}: AnimatedHeadingClientProps) {
  const ref = useRef<HTMLHeadingElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches || immediate) {
      const raf = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [immediate]);

  return (
    <Tag
      ref={ref as never}
      id={id}
      className={`${className || ""} ah-heading${visible ? " is-visible" : ""}`.trim()}
      aria-label={label}
      style={{ ["--underline-delay" as string]: `${underlineDelay}ms` }}
    >
      <span aria-hidden="true" className="ah-visual">
        {children}
      </span>
    </Tag>
  );
}

"use client";

import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";

type AnimatedHeadingProps = {
  as: "h1" | "h2";
  className?: string;
  children: ReactNode;
  immediate?: boolean;
  id?: string;
};

function getText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (!node) return "";
  if (Array.isArray(node)) return node.map(getText).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return getText(node.props.children);
  }
  return "";
}

function splitParts(text: string): string[] {
  return text.split(/(\s+)/).filter((part) => part.length > 0);
}

export function AnimatedHeading({
  as: Tag,
  className,
  children,
  immediate = false,
  id,
}: AnimatedHeadingProps) {
  const ref = useRef<HTMLHeadingElement | null>(null);
  const [visible, setVisible] = useState(false);
  const text = useMemo(
    () => getText(children).replace(/\s+/g, " ").trim(),
    [children],
  );
  const totalWords = useMemo(
    () => text.split(/\s+/).filter(Boolean).length,
    [text],
  );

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

  let wordIndex = 0;

  const renderWords = (value: string, keyPrefix: string) => {
    const parts = splitParts(value);
    return parts.map((part, index) => {
      if (/^\s+$/.test(part)) {
        return <span key={`${keyPrefix}-s-${index}`}> </span>;
      }

      const current = wordIndex++;
      const style = {
        ["--word-delay" as string]: `${current * 70}ms`,
      } as CSSProperties;

      return (
        <span key={`${keyPrefix}-w-${index}`} className="ah-word-wrap">
          <span className="ah-word" style={style}>
            {part}
          </span>
        </span>
      );
    });
  };

  const renderNode = (node: ReactNode, keyPrefix: string): ReactNode => {
    if (typeof node === "string" || typeof node === "number") {
      return renderWords(String(node), keyPrefix);
    }

    if (!node || typeof node === "boolean") return null;

    if (Array.isArray(node)) {
      return Children.map(node, (child, index) =>
        renderNode(child, `${keyPrefix}-${index}`),
      );
    }

    if (isValidElement<{ children?: ReactNode; className?: string }>(node)) {
      if (node.type === "br") {
        return cloneElement(node, { key: keyPrefix });
      }

      if (node.type === "svg") {
        return cloneElement(node as ReactElement<Record<string, unknown>>, {
          key: keyPrefix,
          "aria-hidden": true,
          focusable: "false",
        });
      }

      const childProps = node.props;
      const className = childProps.className || "";
      const isUnderline = className.includes("draw-underline");

      if (isUnderline) {
        const processedChildren = Children.map(
          childProps.children,
          (child, index) => {
            if (isValidElement(child) && child.type === "svg") {
              return cloneElement(
                child as ReactElement<Record<string, unknown>>,
                {
                  key: `${keyPrefix}-svg-${index}`,
                  "aria-hidden": true,
                  focusable: "false",
                },
              );
            }
            return renderNode(child, `${keyPrefix}-u-${index}`);
          },
        );

        return cloneElement(
          node as ReactElement<{ className?: string; children?: ReactNode }>,
          {
            key: keyPrefix,
            className: `${className}${visible ? " is-visible" : ""}`,
          },
          processedChildren,
        );
      }

      const processedChildren = Children.map(
        childProps.children,
        (child, index) => renderNode(child, `${keyPrefix}-${index}`),
      );

      return cloneElement(
        node as ReactElement<{ children?: ReactNode }>,
        { key: keyPrefix },
        processedChildren,
      );
    }

    return null;
  };

  const underlineDelay = Math.max(0, (totalWords - 1) * 70 + 450);

  return (
    <Tag
      ref={ref as never}
      id={id}
      className={`${className || ""} ah-heading${visible ? " is-visible" : ""}`.trim()}
      aria-label={text}
      style={{ ["--underline-delay" as string]: `${underlineDelay}ms` }}
    >
      <span aria-hidden="true" className="ah-visual">
        {renderNode(children, "root")}
      </span>
    </Tag>
  );
}

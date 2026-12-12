import {
  Children,
  cloneElement,
  isValidElement,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";
import { AnimatedHeadingClient } from "@/components/AnimatedHeadingClient";

type AnimatedHeadingProps = {
  as: "h1" | "h2";
  className?: string;
  children: ReactNode;
  immediate?: boolean;
  id?: string;
  delay?: number;
};

function getText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (!node) return "";
  if (Array.isArray(node)) {
    return node.reduce((label, child) => {
      const text = getText(child);
      if (!text) return label;
      if (!label) return text;

      const last = label[label.length - 1];
      const first = text[0];
      const needsSpace =
        !/\s/.test(last) && !/\s/.test(first) && !/^[.,;:!?]/.test(text);

      return `${label}${needsSpace ? " " : ""}${text}`;
    }, "");
  }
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
  delay = 0,
}: AnimatedHeadingProps) {
  const text = getText(children).replace(/\s+/g, " ").trim();

  let wordIndex = 0;

  const renderWords = (value: string, keyPrefix: string) => {
    const parts = splitParts(value);
    return parts.map((part, index) => {
      if (/^\s+$/.test(part)) {
        return <span key={`${keyPrefix}-s-${index}`}> </span>;
      }

      const current = wordIndex++;
      const style = {
        ["--word-delay" as string]: `${delay + current * 70}ms`,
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
      const childClassName = childProps.className || "";
      const isUnderline = childClassName.includes("draw-underline");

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
          { key: keyPrefix, className: childClassName },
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

  const content = renderNode(children, "root");
  const underlineDelay = delay + Math.max(0, (wordIndex - 1) * 70 + 450);

  return (
    <AnimatedHeadingClient
      as={Tag}
      className={className}
      immediate={immediate}
      id={id}
      label={text}
      underlineDelay={underlineDelay}
    >
      {content}
    </AnimatedHeadingClient>
  );
}

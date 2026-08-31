import type { ElementType, ReactNode } from "react";
import { useReveal } from "../lib/hooks";

type Props = {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  y?: number;
  scale?: number;
  className?: string;
  threshold?: number;
};

export default function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  y = 26,
  scale = 1,
  className = "",
  threshold = 0.16,
}: Props) {
  const ref = useReveal<HTMLElement>(threshold);
  return (
    <Tag
      ref={ref as never}
      className={`reveal ${className}`}
      style={
        {
          "--rv-d": `${delay}ms`,
          "--rv-y": `${y}px`,
          "--rv-s": scale,
        } as React.CSSProperties
      }
    >
      {children}
    </Tag>
  );
}

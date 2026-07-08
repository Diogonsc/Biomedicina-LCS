import type { ElementType, ReactNode } from "react";
import { useReveal } from "../../hooks/useReveal";
import styles from "./Reveal.module.css";

interface RevealProps {
  children: ReactNode;
  /** Elemento HTML renderizado (padrão: div). */
  as?: ElementType;
  /** Atraso da animação em milissegundos. */
  delay?: number;
  className?: string;
}

export function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  className = "",
}: RevealProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <Tag
      ref={ref}
      className={`${styles.reveal} ${isVisible ? styles.visible : ""} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

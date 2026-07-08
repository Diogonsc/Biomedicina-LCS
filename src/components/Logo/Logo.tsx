import styles from "./Logo.module.css";

interface LogoProps {
  /** Rótulo acessível do logotipo. */
  title: string;
  /** Anima a entrada do logotipo (padrão: true). */
  animated?: boolean;
  className?: string;
}

export function Logo({ title, animated = true, className = "" }: LogoProps) {
  return (
    <span
      role="img"
      aria-label={title}
      className={`${styles.logo} ${animated ? "" : styles.static} ${className}`.trim()}
    />
  );
}

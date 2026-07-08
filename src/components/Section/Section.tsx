import type { ReactNode } from "react";
import { Reveal } from "../Reveal/Reveal";
import { SectionHeader } from "../SectionHeader/SectionHeader";
import styles from "./Section.module.css";

interface SectionProps {
  id: string;
  num: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, num, title, children }: SectionProps) {
  return (
    <section id={id} className={styles.section}>
      <SectionHeader num={num} title={title} />
      <Reveal delay={80}>{children}</Reveal>
    </section>
  );
}

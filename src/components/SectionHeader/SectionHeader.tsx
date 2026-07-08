import { Reveal } from "../Reveal/Reveal";
import styles from "./SectionHeader.module.css";

interface SectionHeaderProps {
  num: string;
  title: string;
}

export function SectionHeader({ num, title }: SectionHeaderProps) {
  return (
    <Reveal className={styles.header}>
      <span className={styles.num}>{num}</span>
      <h2 className={styles.title}>{title}</h2>
    </Reveal>
  );
}

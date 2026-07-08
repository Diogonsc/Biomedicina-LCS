import type { Formacao } from "../../data/site";
import styles from "./Timeline.module.css";

interface TimelineProps {
  items: Formacao[];
}

export function Timeline({ items }: TimelineProps) {
  return (
    <div className={styles.timeline}>
      {items.map((item) => (
        <div className={styles.row} key={item.title}>
          <div className={styles.year}>{item.year}</div>
          <div>
            <h3>{item.title}</h3>
            <div className={styles.place}>{item.place}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

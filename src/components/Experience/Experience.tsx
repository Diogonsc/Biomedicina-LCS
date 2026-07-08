import type { Experience as ExperienceItem } from "../../data/site";
import styles from "./Experience.module.css";

interface ExperienceProps {
  items: ExperienceItem[];
}

export function Experience({ items }: ExperienceProps) {
  return (
    <div className={styles.list}>
      {items.map((item) => (
        <div className={styles.row} key={`${item.period}-${item.role}`}>
          <div className={styles.period}>{item.period}</div>
          <div>
            <h3 className={styles.role}>{item.role}</h3>
            <div className={styles.place}>{item.place}</div>
            <p className={styles.text}>{item.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

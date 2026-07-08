import type { Area } from "../../data/site";
import styles from "./AreaCard.module.css";

interface AreaCardProps {
  area: Area;
}

export function AreaCard({ area }: AreaCardProps) {
  const { icon: Icon, id, title, text } = area;

  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <span className={styles.num}>{id}</span>
        <Icon size={20} className={styles.icon} aria-hidden="true" />
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

interface AreaGridProps {
  areas: Area[];
}

export function AreaGrid({ areas }: AreaGridProps) {
  return (
    <div className={styles.grid}>
      {areas.map((area) => (
        <AreaCard key={area.id} area={area} />
      ))}
    </div>
  );
}

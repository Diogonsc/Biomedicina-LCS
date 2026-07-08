import { QUALIFICACAO } from "../../data/site";
import styles from "./Profile.module.css";

export function Profile() {
  return (
    <div className={styles.grid}>
      <div className={styles.body}>
        {QUALIFICACAO.paragraphs.map((text) => (
          <p key={text.slice(0, 24)}>{text}</p>
        ))}
      </div>

      <dl className={styles.side}>
        {QUALIFICACAO.highlights.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

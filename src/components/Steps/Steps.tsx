import type { Step } from "../../data/site";
import styles from "./Steps.module.css";

interface StepsProps {
  steps: Step[];
}

export function Steps({ steps }: StepsProps) {
  return (
    <div className={styles.steps}>
      {steps.map((step) => (
        <div className={styles.step} key={step.id}>
          <span className={styles.num}>{step.id}</span>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </div>
      ))}
    </div>
  );
}

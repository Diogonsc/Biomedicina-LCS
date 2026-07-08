import { ChevronRight } from "lucide-react";
import { PROFILE } from "../../data/site";
import { Button } from "../Button/Button";
import { Logo } from "../Logo/Logo";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <header className={styles.hero} id="topo">
      <div className={styles.content}>
        <div className={styles.meta}>
          <span>{PROFILE.register}</span>
          <span>{PROFILE.field}</span>
          <span>{PROFILE.location}</span>
        </div>

        <div className={styles.middle}>
          <p className={styles.eyebrow}>{PROFILE.role}</p>
          <h1 className={styles.title}>{PROFILE.name}</h1>
          <p className={styles.lede}>{PROFILE.lede}</p>
        </div>

        <div className={styles.cta}>
          <Button as="a" href="#contratacao" variant="solid">
            Como contratar <ChevronRight size={15} />
          </Button>
          <Button as="a" href="#contato" variant="ghost">
            Contato
          </Button>
        </div>
      </div>

      <div className={styles.sealWrap}>
        <Logo title={`Logotipo ${PROFILE.name} — Biomedicina Legal`} />
      </div>
    </header>
  );
}

import { Reveal } from "../Reveal/Reveal";
import { SectionHeader } from "../SectionHeader/SectionHeader";
import { CONTACTS, CONTACT_NOTE, FOOTER, PROFILE } from "../../data/site";
import { Logo } from "../Logo/Logo";
import styles from "./Footer.module.css";

export function Footer() {
  const rows = CONTACTS.filter((item) => item.href);

  return (
    <footer id="contato" className={styles.footer}>
      <span className={styles.watermark} aria-hidden="true">
        <Logo
          title={`Logotipo ${PROFILE.name} — Biomedicina Legal`}
          animated={false}
        />
      </span>

      <SectionHeader num="06" title="Contato" />

      <Reveal delay={80}>
        <div className={styles.perforation}>{FOOTER.perforation}</div>

        <div className={styles.grid}>
          <div className={styles.signature}>
            <div>
              <h3 className={styles.sigName}>{PROFILE.name}</h3>
              <div className={styles.sigRole}>{FOOTER.role}</div>
            </div>

            <p className={styles.sigNote}>{CONTACT_NOTE}</p>

            <div className={styles.sigLine}>
              <div className={styles.sigMeta}>{FOOTER.meta}</div>
            </div>
          </div>

          <div className={styles.tag}>
            <span className={styles.tagHole} />
            <span className={styles.tagLabel}>{FOOTER.tagLabel}</span>

            {rows.map(({ icon: Icon, href, external, value, label }) => (
              <a
                key={label}
                className={styles.tagRow}
                href={href}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                <Icon size={16} aria-hidden="true" />
                {value}
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </footer>
  );
}

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, PROFILE } from "../../data/site";
import { Logo } from "../Logo/Logo";
import styles from "./Navbar.module.css";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <a href="#topo" className={styles.brand} onClick={close}>
          <span className={styles.brandLogo}>
            <Logo title={`Logotipo ${PROFILE.name}`} animated={false} />
          </span>
          <span className={styles.abbr}>{PROFILE.initials}</span>
        </a>

        <div className={styles.links}>
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className={styles.toggle}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="menu-mobile"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div
        id="menu-mobile"
        className={`${styles.mobile} ${open ? styles.open : ""}`.trim()}
      >
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={close}>
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

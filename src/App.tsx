import { Navbar } from "./components/Navbar/Navbar";
import { Hero } from "./components/Hero/Hero";
import { Section } from "./components/Section/Section";
import { Profile } from "./components/Profile/Profile";
import { AreaGrid } from "./components/AreaCard/AreaCard";
import { Timeline } from "./components/Timeline/Timeline";
import { Experience } from "./components/Experience/Experience";
import { Steps } from "./components/Steps/Steps";
import { Footer } from "./components/Footer/Footer";
import {
  AREAS,
  CONTRATACAO,
  EXPERIENCIA,
  FORMACAO,
  PROFILE,
} from "./data/site";
import styles from "./App.module.css";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />

      <main>
        <Section id="perfil" num="01" title="Perfil">
          <Profile />
        </Section>

        <Section id="formacao" num="02" title="Formação">
          <Timeline items={FORMACAO} />
        </Section>

        <Section id="experiencia" num="03" title="Experiência">
          <Experience items={EXPERIENCIA} />
        </Section>

        <Section id="atuacao" num="04" title="Áreas de atuação">
          <AreaGrid areas={AREAS} />
        </Section>

        <Section id="contratacao" num="05" title="Assistência técnica — como contratar">
          <Steps steps={CONTRATACAO} />
        </Section>

        <Footer />
      </main>

      <div className={styles.footBottom}>
        <div className={styles.inner}>
          © {new Date().getFullYear()} {PROFILE.name} — Biomedicina Legal
        </div>
      </div>
    </>
  );
}

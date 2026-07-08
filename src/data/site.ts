import type { ComponentType } from "react";
import {
  Dna,
  FileText,
  FlaskConical,
  Fingerprint,
  Mail,
  MapPin,
  Phone,
  Scale,
} from "lucide-react";
import { LinkedinIcon } from "../components/icons/LinkedinIcon";

/* ==========================================================================
   Tipos
   ========================================================================== */

/** Contrato mínimo compartilhado por ícones lucide e ícones customizados. */
export type IconComponent = ComponentType<{
  size?: number | string;
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
}>;

export interface NavLink {
  href: string;
  label: string;
}

export interface Area {
  id: string;
  icon: IconComponent;
  title: string;
  text: string;
}

export interface Formacao {
  year: string;
  title: string;
  place: string;
}

export interface Experience {
  period: string;
  role: string;
  place: string;
  text: string;
}

export interface Step {
  id: string;
  title: string;
  text: string;
}

export interface ContactItem {
  icon: IconComponent;
  href?: string;
  external?: boolean;
  value: string;
  label: string;
}

/* ==========================================================================
   Perfil
   ========================================================================== */
export const PROFILE = {
  name: "Luiza Cristine Calheiros dos Santos",
  role: "Assistência técnica & perícia forense",
  location: "Rio de Janeiro / RJ",
  register: "Registro CRBM Nº 9999999999999999",
  field: "Biomedicina Legal & Perícia Forense",
  initials: "LCS",
  lede:
    "Biomédica com formação voltada à perícia forense — atuação técnica em processos que exigem precisão, imparcialidade e fundamentação científica, a serviço de advogados, escritórios e partes interessadas.",
} as const;

/* ==========================================================================
   Navegação
   ========================================================================== */
export const NAV_LINKS: NavLink[] = [
  { href: "#perfil", label: "Perfil" },
  { href: "#formacao", label: "Formação" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#atuacao", label: "Atuação" },
  { href: "#contratacao", label: "Contratação" },
  { href: "#contato", label: "Contato" },
];

/* ==========================================================================
   Áreas de atuação
   ========================================================================== */
export const AREAS: Area[] = [
  {
    id: "01",
    icon: Fingerprint,
    title: "Perícia em local de crime",
    text: "Coleta, preservação e análise de vestígios biológicos em cenas de crime, seguindo cadeia de custódia.",
  },
  {
    id: "02",
    icon: Dna,
    title: "Genética forense",
    text: "Exames de DNA para identificação humana, investigação de vínculo genético e apoio a inquéritos.",
  },
  {
    id: "03",
    icon: FlaskConical,
    title: "Toxicologia forense",
    text: "Análise de substâncias em fluidos e tecidos biológicos para fins de investigação judicial.",
  },
  {
    id: "04",
    icon: Scale,
    title: "Assistência técnica judicial",
    text: "Elaboração de pareceres técnicos e acompanhamento de perícias oficiais a pedido de partes em processo.",
  },
];

/* ==========================================================================
   Formação
   ========================================================================== */
export const FORMACAO: Formacao[] = [
  {
    year: "Em andamento",
    title: "Pós-graduação em Biomedicina Legal e Perícia Forense",
    place: "Instituição a definir",
  },
  {
    year: "2026",
    title: "Bacharelado em Biomedicina",
    place: "Universidade Federal do Rio de Janeiro (UFRJ)",
  },
];

/* ==========================================================================
   Experiência
   ========================================================================== */

export const EXPERIENCIA: Experience[] = [
  {
    period: "2025 — Atual",
    role: "Estagiária de Laboratório",
    place: "Laboratório de Análises Clínicas — Hospital Universitário Clementino Fraga Filho (UFRJ)",
    text: "Apoio na coleta, processamento e análise de amostras biológicas, com registro de cadeia de custódia em exames laboratoriais.",
  },
  {
    period: "2024 — 2025",
    role: "Iniciação científica",
    place: "Núcleo de Estudos em Genética Forense — UFRJ",
    text: "Participação em projeto de pesquisa sobre marcadores genéticos aplicados à identificação humana.",
  },
  {
    period: "2023",
    role: "Monitoria acadêmica",
    place: "Disciplina de Bioquímica Clínica — UFRJ",
    text: "Apoio a aulas práticas de laboratório e atendimento a alunos em atividades experimentais.",
  },
];
 

/* ==========================================================================
   Como contratar
   ========================================================================== */
export const CONTRATACAO: Step[] = [
  {
    id: "01",
    title: "Contato inicial",
    text: "Advogado ou parte interessada descreve o caso e o tipo de exame ou parecer necessário.",
  },
  {
    id: "02",
    title: "Nomeação",
    text: "Indicação formal como assistente técnica nos autos do processo, dentro do prazo processual.",
  },
  {
    id: "03",
    title: "Análise técnica",
    text: "Estudo do laudo oficial, dos autos e, quando cabível, acompanhamento da perícia em campo.",
  },
  {
    id: "04",
    title: "Parecer técnico",
    text: "Entrega de parecer fundamentado, redigido em linguagem técnica e juridicamente utilizável.",
  },
];

/* ==========================================================================
   Contato
   ========================================================================== */
export const CONTACTS: ContactItem[] = [
  {
    icon: Mail,
    href: "mailto:contato@luizacalheiros.com.br",
    value: "contato@luizacalheiros.com.br",
    label: "E-mail profissional",
  },
  {
    icon: Phone,
    href: "tel:+5521981155035",
    value: "(21) 98115-5035",
    label: "Telefone / WhatsApp",
  },
  {
    icon: LinkedinIcon,
    href: "https://www.linkedin.com/in/luizacalheiros",
    external: true,
    value: "linkedin.com/in/luizacalheiros",
    label: "LinkedIn",
  },
  {
    icon: FileText,
    href: "https://lattes.cnpq.br/9999999999999999",
    external: true,
    value: "lattes.cnpq.br/9999999999999999",
    label: "Currículo Lattes",
  },
  {
    icon: MapPin,
    value: "Rio de Janeiro, RJ",
    label: "Atendimento presencial e remoto",
  },
];

export const CONTACT_NOTE =
  "Atendimento a advogados, escritórios e partes interessadas em processos que demandem parecer técnico em Biomedicina Legal. Solicitações são respondidas em até dois dias úteis.";

/* ==========================================================================
   Encerramento / rodapé
   ========================================================================== */
export const FOOTER = {
  perforation: "Encerramento do documento",
  role: "Biomedicina Legal — Assistência Técnica Judicial",
  meta: "Rio de Janeiro, RJ · CRBM 9999999999999999",
  tagLabel: "Dados de contato",
} as const;

/* ==========================================================================
   Qualificação
   ========================================================================== */
export interface Highlight {
  label: string;
  value: string;
}

export const QUALIFICACAO = {
  paragraphs: [
    "Formada em Biomedicina, atualmente em pós-graduação em Biomedicina Legal e Perícia Forense. Interesse técnico voltado à análise de evidências biológicas aplicadas à investigação judicial, com atenção à cadeia de custódia, à documentação técnica e à clareza na comunicação de resultados para o meio jurídico.",
    "Atuação orientada por rigor metodológico e imparcialidade — princípios centrais para quem produz prova técnica utilizada em processos judiciais.",
  ],
  highlights: [
    { label: "Formação", value: "Biomedicina — UFRJ" },
    { label: "Registro profissional", value: "CRBM 9999999999999999" },
    { label: "Área principal", value: "Biomedicina Legal" },
    { label: "Atuação", value: "Assistência técnica judicial" },
  ] satisfies Highlight[],
} as const;

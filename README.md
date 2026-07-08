# LCS Site — Luiza Cristine Calheiros dos Santos

Landing page profissional para atuação em **Biomedicina Legal e Perícia Forense**.
Construída com **React 19 + TypeScript + Vite**, com foco em componentes
reutilizáveis, layout **mobile-first** e acessibilidade.

## Scripts

```bash
npm install     # instala dependências
npm run dev     # ambiente de desenvolvimento (HMR)
npm run build   # type-check + build de produção
npm run lint    # análise estática com ESLint
npm run preview # pré-visualização do build
```

## Arquitetura

O projeto separa **dados**, **UI reutilizável** e **composição de página**:

```
src/
├── data/
│   └── site.ts              # Conteúdo e tipos (fonte única de verdade)
├── hooks/
│   └── useReveal.ts         # IntersectionObserver p/ animação de entrada
├── components/
│   ├── Reveal/              # Wrapper de animação por scroll
│   ├── Button/              # Botão polimórfico (link/button) + variantes
│   ├── Navbar/              # Navegação sticky com menu mobile
│   ├── Hero/                # Cabeçalho principal
│   ├── Seal/                # Selo com iniciais
│   ├── Section/             # Shell de seção numerada (tema claro/escuro)
│   ├── Profile/             # Bloco de qualificação
│   ├── AreaCard/            # Grid + card de áreas de atuação
│   ├── Timeline/            # Linha do tempo de formação
│   ├── Steps/               # Passos de contratação
│   ├── Contact/             # Lista de contatos + nota
│   └── icons/               # Ícones de marca customizados (ex.: LinkedIn)
├── App.tsx                  # Composição da página
├── index.css                # Design tokens, reset e utilitários globais
└── main.tsx                 # Entrada da aplicação
```

## Decisões técnicas

- **Mobile-first**: todo o CSS parte do layout de menor largura e cresce com
  `@media (min-width: …)`, garantindo boa experiência em qualquer dispositivo.
- **CSS Modules**: estilos escopados por componente, evitando colisões e
  facilitando manutenção. Design tokens ficam em `:root` (`index.css`).
- **Dados desacoplados da UI**: textos, links e ícones vivem em `data/site.ts`,
  então atualizar conteúdo não exige mexer nos componentes.
- **Acessibilidade**: navegação com `aria-*`, `:focus-visible`, respeito a
  `prefers-reduced-motion` e ícones marcados como decorativos.
- **Ícones**: `lucide-react` para ícones utilitários; ícones de marca (LinkedIn)
  são componentes SVG próprios, pois foram removidos do pacote.

# Glicoteca

PWA educativo em português para entender o diabetes tipo 1: o raciocínio por trás da insulina, da contagem de carboidratos, do sensor e das emergências.

**Material educativo. Não substitui orientação médica.** Todos os números de dose no app são exemplos fictícios; parâmetros reais (FS, relação I:C, alvos) são definidos com endocrinologista e nutricionista. O app não calcula doses para uso real (fora do escopo de dispositivo médico da RDC 657/2022 da Anvisa).

## O que tem

- **Trilha de aprendizado** — 19 lições em 8 módulos, do que acontece no corpo até direitos no SUS. Base: guia escrito pelo autor + diretrizes (ADA, SBD, ISPAD).
- **Simuladores** — curvas ilustrativas de refeição gordurosa vs normal, pré-bolus, empilhamento de insulina (IOB) e um walkthrough da regra dos 15.
- **Quizzes** — 30 cenários reais com explicação por alternativa e link para a lição ao errar.
- **Glossário** — FS, I:C, TIR, IOB, AGP… com bottom-sheet acessível de qualquer lição.
- **SOS** — regra dos 15, hipo grave/glucagon, sinais de emergência e kit, tudo offline.

## Stack

Vite + React 19 + TypeScript · Tailwind CSS v4 · react-router · vite-plugin-pwa (precache total, funciona offline) · Vitest. Sem backend: progresso em `localStorage`, nenhum dado de saúde é coletado.

Design system: adaptação do `DESIGN.md` (análise da Oura — papel quente, serifa Fraunces, sans Inter, um único azul de ação).

## Rodar

```bash
npm install
npm run dev        # desenvolvimento
npm test           # testes do modelo matemático do simulador
npm run build      # build de produção (dist/)
npm run deploy     # build + wrangler pages deploy
```

## Estrutura de conteúdo

Lições, quizzes e glossário são dados tipados em `src/content/` — adicionar conteúdo é criar um arquivo e registrá-lo no `index.ts` da pasta, sem tocar em componentes. O texto-fonte do guia está em `docs/guia-fonte.md`.

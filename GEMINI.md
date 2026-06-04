# Instruções para Agentes de IA

Contexto: Este repositório contém o "Simulador de Dados" (Dice Roller), composto por uma aplicação Web e uma Mobile, compartilhando a mesma regra de negócios. 

## Stack e Arquitetura
- **Ecossistema:** JavaScript/TypeScript num ambiente de Monorepo (Workspaces Nativos do npm/yarn).
- **Web:** React, Framer Motion (para animações 3D/troca de faces).
- **Mobile:** React Native (Expo), `expo-sensors` (para acelerômetro), Reanimated/Lottie (para animações).
- **Core Compartilhado:** Regras de negócio e Hooks customizados devem ser isolados em um pacote compartilhado (ex: `packages/core` ou `shared`) para consumo em ambos os fronts.

## Estrutura & Convenções
- Usar idioma inglês para código (variáveis, funções) e comentários/JSDoc, exceto documentações internas (.md).
- Seguir convenções de estilo do ESLint e Prettier (quando configurados).
- Evitar comentários desnecessários; código claro deve falar por si.
- Evitar tipagens em linha quando complexas; usar interfaces/tipos nomeados.
- Evitar "any" sempre que o tipo for conhecido; priorizar `unknown`.
- Manter regras de negócio (sorteio, isRolling) separadas da camada de UI (componentes visuais).

## Git & Branching Strategy
- **Branch `main`**: Apenas para código estável e pronto para produção.
- **Branch `dev`**: Para o desenvolvimento de novas implementações e refatorações. Todo o foco de novos épicos, correções e testes maiores deve acontecer nesta branch antes de ir para a `main`.

## Testes
- Jest + `@testing-library/react` (Web) e `@testing-library/react-native` (Mobile); setup apropriado para cada ambiente.
- Cobertura 100% global (branches/funcs/linhas/statements). Não reduza thresholds; ao criar código novo, escreva testes mantendo cobertura.
- Validar se o teste faz sentido (não apenas para aumentar cobertura, por ex: "should call x function" e o corpo do teste chama diretamente a função x).
- Manter equivalência de cobertura e análise de código com ferramentas como Sonar (caso utilizadas).
- Scripts: `npm run test`, `test:watch`, `test:coverage` (gera relatório em `coverage/`).
- Os testes devem possuir títulos em inglês e o título deve complementar o “it” (it requests, it calls, ou it should call, it should request).

## Base de Conhecimento (Obsidian Local)
- A pasta `dice/` atua como o *vault* (Obsidian) local do projeto. Ela deve ser a principal fonte de verdade para o contexto.
- **Épicos e Planejamentos Ágeis:** Devem ser sempre documentados e mantidos atualizados na pasta `dice/epics/`.
- **Produção de Conteúdo e Tom de Voz:** Documentos gerados ou materiais de histórico devem ser mantidos em `dice/content/`.

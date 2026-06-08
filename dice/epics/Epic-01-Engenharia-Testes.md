### 🚀 Título do Épico
Elevação da Qualidade de Engenharia e Cobertura de Testes

### 📋 Resumo Executivo (Elevator Pitch)
A iniciativa visa garantir a confiabilidade e estabilidade técnica do projeto Dice Roller (tanto Web quanto pacotes Core), configurando uma infraestrutura de testes unitários robusta e corrigindo débitos técnicos críticos. A implementação de uma suíte de testes (Vitest/Jest + Testing Library) com 100% de cobertura nos garantirá que o dado sempre role e funcione corretamente. Além disso, vamos remover memory leaks atuais e garantir o padrão ouro de Clean Code (Inglês) nos repositórios.

### 🎯 Valor de Negócio e Objetivos
* **Por que estamos fazendo isso?** Evitar que bugs e regressões quebrem a experiência principal (o rolar de dados) que é crucial para qualquer jogo. Um código testado reduz tempo de manutenção futura e custo.
* **Quem será impactado?** O time de desenvolvimento (melhor DX e segurança para refatorar) e o usuário final (aplicação não vai congelar ou falhar).

### 📊 Métricas de Sucesso (KPIs)
* Atingir e manter 100% de cobertura de código (branches/funcs/linhas) na suíte Web e Core.
* Eliminar 100% dos memory leaks relacionados ao hook de rolagem de dados (0 React warnings de unmounted components).
* Reduzir para zero os comentários em idiomas não-ingleses na base de código do pacote Core.

### 🚧 Escopo
* **O que ESTÁ no escopo:** 
  * Configuração do Jest/Vitest e React Testing Library para os apps `web` e `core`.
  * Criação de testes unitários para `App.tsx` (Web) e `useDiceRoller.ts` (Core).
  * Correção de memory leak (clean up do `setTimeout`) no `useDiceRoller`.
  * Tradução de comentários do Português para o Inglês no Core.
* **O que NÃO ESTÁ no escopo:**
  * Testes E2E (Cypress/Playwright).
  * Criação de testes para o `apps/mobile` (isso fará parte de um épico futuro).

### 🧩 Desdobramento de Histórias (Story Breakdown)
* **Story 1:** Configurar Infraestrutura de Testes Vitest/Jest para o Monorepo.
* **Story 2:** Criar Testes Unitários para o pacote Core e resolver Memory Leak.
* **Story 3:** Criar Testes Unitários para o App Web.
* **Story 4:** Padronizar Idioma (Clean Code) no Pacote Core.

### ⚠️ Riscos e Dependências
* Pode haver conflito de configuração entre o Vite e o Jest/Vitest no ambiente de Monorepo.

---

## Histórias de Usuário (User Stories)

### 📖 Título da História: Configurar Infraestrutura de Testes para Web e Core

### 👤 User Story (A Narrativa)
> **Como um** Desenvolvedor de Software,
> **Eu quero** configurar o ambiente de testes (Jest/Vitest e Testing Library) nos pacotes `apps/web` e `packages/core`,
> **Para que** possamos criar e rodar testes unitários exigindo a cobertura de 100% global, prevenindo quebras em produção.

### ✅ Critérios de Aceitação (BDD / Gherkin)
* **Cenário 1: Sucesso na rodada de testes do Web**
    * **Dado que** o desenvolvedor executa `npm run test` no diretório `apps/web`
    * **Quando** os scripts de teste terminarem de rodar
    * **Então** o console deve exibir os resultados do Jest/Vitest e gerar o relatório em `coverage/` com a verificação do threshold de 100%.

### 🛠️ Notas Técnicas e Restrições
Dependências a instalar: `vitest`, `@testing-library/react`, `@testing-library/dom`, `jsdom`, `@testing-library/jest-dom`, `@vitest/coverage-v8`. Adicionar os scripts de teste no `package.json`.

---

### 📖 Título da História: Corrigir Memory Leak e Testar `useDiceRoller`

### 👤 User Story (A Narrativa)
> **Como um** Desenvolvedor Front-end,
> **Eu quero** corrigir a falta de cleanup do timer no `useDiceRoller` e testar seus comportamentos,
> **Para que** o React não exiba warnings de atualização de estado em componentes desmontados, e a lógica de sorteio fique 100% blindada.

### ✅ Critérios de Aceitação (BDD / Gherkin)
* **Cenário 1: Limpeza do timer ao desmontar componente**
    * **Dado que** o dado está rolando (isRolling = true)
    * **Quando** o componente que invocou `useDiceRoller` for desmontado
    * **Então** o timer do `setTimeout` deve ser limpo internamente (`clearTimeout`).

* **Cenário 2: Caminho feliz da rolagem (Teste)**
    * **Dado que** o usuário invoca a função `rollDice`
    * **Quando** o `rollDelayMs` for atingido
    * **Então** `isRolling` deve ir para `false` e `value` deve estar entre 1 e 6.

### 🛠️ Notas Técnicas e Restrições
Ajustar `useDiceRoller.ts` implementando ref pra armazenar o `NodeJS.Timeout` ou usar um `useEffect` de cleanup.

---

### 📖 Título da História: Padronizar Idioma (Clean Code) no Pacote Core

### 👤 User Story (A Narrativa)
> **Como um** Engenheiro de Software Sênior,
> **Eu quero** traduzir todos os comentários internos do hook `useDiceRoller` para o Inglês,
> **Para que** a base de código do projeto obedeça à regra de convenção do repositório (`GEMINI.md`).

### ✅ Critérios de Aceitação (BDD / Gherkin)
* **Cenário 1: Comentários em Inglês**
    * **Dado que** o desenvolvedor abre `packages/core/src/hooks/useDiceRoller.ts`
    * **Quando** ler a documentação interna e código
    * **Então** não haverá palavras em português e tudo deve refletir um idioma universal e técnico.

### 🛠️ Notas Técnicas e Restrições
Alteração puramente textual e de legibilidade (Não quebra testes).

### 🚀 Título do Épico
Revitalização da Interface Web (Dado 3D e Componentização) e Acessibilidade

### 📋 Resumo Executivo (Elevator Pitch)
Este épico foca na modernização da interface Web do simulador de dados. O objetivo é alcançar o "Efeito WOW" exigido nos padrões estéticos do projeto, trocando a animação atual (2D achatada) por um dado 3D real usando `preserve-3d` e framer-motion. Adicionalmente, tornaremos o aplicativo plenamente acessível via teclado/leitores de tela (A11y) e extrairemos as lógicas de UI presentes no `App.tsx` para componentes reutilizáveis.

### 🎯 Valor de Negócio e Objetivos
* **Por que estamos fazendo isso?** Melhorar o engajamento e causar uma ótima primeira impressão com uma animação 3D premium. Adicionalmente, acessibilidade garante que 100% do público possa interagir com o app, não apenas usuários de mouse.
* **Quem será impactado?** O usuário final que experimentará um dado com física visual realista, além de usuários de tecnologias assistivas.

### 📊 Métricas de Sucesso (KPIs)
* O Lighthouse score de Acessibilidade (A11y) da página inicial deve saltar para 100.
* A renderização visual não deve causar queda severa de FPS (Manter 60 FPS na animação).
* Complexidade Ciclomática do arquivo `App.tsx` reduzida, isolando todo o layout do cubo no componente `<Dice />`.

### 🚧 Escopo
* **O que ESTÁ no escopo:**
  * Componentização da lógica visual e extração do novo `<Dice />`.
  * Ajustes de HTML/CSS (`role="button"`, `tabIndex`, `onKeyDown`) para acessibilidade do componente Dado.
  * Criação das 6 faces de um cubo real usando CSS Grid/Transforms e integração com framer-motion.
* **O que NÃO ESTÁ no escopo:**
  * Uso de bibliotecas pesadas de 3D como Three.js/React Three Fiber (focaremos apenas em framer-motion e CSS).

### 🧩 Desdobramento de Histórias (Story Breakdown)
* **Story 1:** Componentização do Layout (`Dice.tsx`).
* **Story 2:** Acessibilidade Universal (A11y) do Dado.
* **Story 3:** Renderização e Animação 3D Premium do Dado.

### ⚠️ Riscos e Dependências
* A animação em CSS 3D pode requerer refinamento manual profundo para a ancoragem dos eixos (perspective) funcionar bem em telas mobile via navegador.

---

## Histórias de Usuário (User Stories)

### 📖 Título da História: Componentização do Layout (`Dice.tsx`)

### 👤 User Story (A Narrativa)
> **Como um** Desenvolvedor Front-end,
> **Eu quero** extrair a estrutura visual e animações de dentro de `App.tsx` para um novo componente isolado `Dice.tsx`,
> **Para que** a manutenibilidade aumente e as responsabilidades de layout da página e lógica visual fiquem separadas.

### ✅ Critérios de Aceitação (BDD / Gherkin)
* **Cenário 1: Extração bem-sucedida**
    * **Dado que** eu abro `App.tsx`
    * **Quando** visualizo a árvore de componentes
    * **Então** devo ver a invocação de `<Dice value={value} isRolling={isRolling} onRoll={rollDice} />` em vez da tag `motion.div` crua.

### 🛠️ Notas Técnicas e Restrições
Colocar em `apps/web/src/components/Dice.tsx`.

---

### 📖 Título da História: Acessibilidade Universal (A11y) do Dado

### 👤 User Story (A Narrativa)
> **Como um** Usuário com deficiência motora,
> **Eu quero** ser capaz de usar a tecla "Enter" ou "Espaço" para jogar o dado,
> **Para que** eu não dependa do uso de um mouse ou toque na tela para interagir com o sistema.

### ✅ Critérios de Aceitação (BDD / Gherkin)
* **Cenário 1: Rolar dado usando teclado**
    * **Dado que** o botão do dado tem foco (`tabIndex={0}`)
    * **Quando** o usuário aperta a tecla "Enter" ou "Space"
    * **Então** a função `rollDice` é disparada e a animação inicia.

* **Cenário 2: Anúncio do Screen Reader**
    * **Dado que** um leitor de tela está ativo
    * **Quando** foca no componente do dado
    * **Então** ele deve anunciar que é um "botão interativo" (`role="button"`).

### 🛠️ Notas Técnicas e Restrições
Adicionar `<div role="button" tabIndex={0} onKeyDown={(e) => { if(e.key === 'Enter' || e.key === ' ') rollDice(); }}>`.

---

### 📖 Título da História: Renderização e Animação 3D Premium do Dado

### 👤 User Story (A Narrativa)
> **Como um** Entusiasta de Boardgames,
> **Eu quero** ver um dado perfeitamente texturizado e animado em 3D,
> **Para que** eu sinta que o aplicativo é uma ferramenta premium com um visual impressionante e imersivo.

### ✅ Critérios de Aceitação (BDD / Gherkin)
* **Cenário 1: Dado exibe 6 faces em formato de cubo**
    * **Dado que** o dado não está girando e o sorteio caiu "4"
    * **Quando** eu observo o componente
    * **Então** a estrutura subjacente do HTML deve ser um cubo contendo 6 faces CSS, rotacionado de forma a mostrar o "4" na frente.

* **Cenário 2: Efeito WOW no Giro**
    * **Dado que** eu acionei a rolagem
    * **Quando** a animação Framer Motion ocorre
    * **Então** o cubo gira com interpolação `preserve-3d`, mostrando diferentes faces durante as rotações `rotateX` e `rotateY`.

### 🛠️ Notas Técnicas e Restrições
Isso exigirá CSS: `.cube { transform-style: preserve-3d; }`, `.face { position: absolute; ... transform: rotateX(...) translateZ(...) }`. Atualizar dependência do `framer-motion` se necessário, mas 11.x é perfeitamente apto.

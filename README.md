# 📋 DevFlow - Kanban Board Semântico

Este projeto é um sistema de gestão de tarefas (Kanban) que demonstra a aplicação de conceitos avançados de engenharia de software no front-end básico, focando em semântica, acessibilidade e lógica de estados.

---

## 🛠️ Diferenciais Técnicos (Engenharia)

Diferente de uma lista de tarefas comum, este projeto foca em:

### 1. Desacoplamento de Estado (Data-Attributes)
Utilizei `data-attributes` (`data-priority`, `data-deadline`) para armazenar informações de negócio diretamente no DOM. Isso permite que o CSS e o JavaScript acessem o "estado" do elemento sem depender de classes de estilização, facilitando a manutenção.

### 2. Lógica de Tempo e Datas
Implementação de um algoritmo em JavaScript que compara a data atual com o prazo da tarefa. O sistema identifica automaticamente tarefas críticas e aplica classes de alerta (`overdue`), demonstrando capacidade de manipulação de lógica condicional.

### 3. Semântica e Acessibilidade (A11y)
* **Tags Estruturais:** Uso de `<main>` para o conteúdo principal, `<section>` para colunas e `<article>` para cada card de tarefa.
* **Hierarquia de Títulos:** Estrutura lógica de `<h1>` a `<h3>` para garantir a navegabilidade por leitores de tela.
* **Formulários Seguros:** Validação nativa com atributos `required` e `pattern` para garantir a integridade dos dados antes do processamento.

### 4. Implementação de Drag and Drop Nativo
Utilizei a API de Drag and Drop do HTML5 para permitir a movimentação de tarefas entre colunas.
* **Eventos de Arraste:** Manipulação de `dragstart`, `dragover` e `dragend`.
* **UX:** Feedback visual dinâmico via CSS para indicar o estado de "em movimento" do objeto, melhorando a experiência do utilizador.
---

## 🏗️ Estrutura do Projeto

* `index.html`: Estrutura semântica completa.
* `style.css`: Layout responsivo com Flexbox e lógica visual baseada em atributos.
* `app.js`: Motor de lógica para validação de prazos e manipulação dinâmica do DOM.

---

## 📝 Normas e Padrões Implementados

* **Comunicação HTTP:** Diferenciação clara entre métodos `GET` e `POST` no formulário de inclusão.
* **Mídia Responsiva:** Uso da tag `<picture>` com `srcset` para otimização de performance em diferentes densidades de tela.
* **Segurança:** Implementação de `rel="noopener noreferrer"` em todos os links externos para evitar vulnerabilidades de segurança no navegador.

---

## 🚀 Como testar

1. Clone o repositório.
2. Abra o `index.html` no navegador.
3. Observe que tarefas com a data de **hoje** (ou passadas) automaticamente ganharão um destaque visual vermelho, simulando um alerta de atraso.

---

## 📧 Contato
**Julio Cesar Demarchi Junior** [LinkedIn](https://www.linkedin.com/in/julio-demarchi-603381337/) | [GitHub](https://github.com/juliodemarchi)
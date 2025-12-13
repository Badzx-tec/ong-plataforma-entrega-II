# Plataforma ONG — Projeto Completo (Entregas I-IV)

**Versão:** 1.0.0  
**Data de Lançamento:** Dezembro 2025  
**Repositório:** [GitHub](https://github.com/Badzx-tec/ong-plataforma-entrega-II)  
**Status:** Produção Pronto  

## Visão Geral

Esta plataforma web foi desenvolvida para apoiar Organizações Não Governamentais (ONGs) na divulgação de projetos, captação de doações e engajamento de voluntários. O projeto demonstra competências completas em desenvolvimento web moderno, incluindo design responsivo, interatividade avançada, acessibilidade WCAG 2.1 AA e otimização para produção.

## Funcionalidades Principais

### 🎨 Design e Interface
- **Design System Completo:** Paleta de cores com 8+ tons, tipografia escalável (5+ tamanhos), espaçamento modular.
- **Layout Responsivo:** Grid 12 colunas, breakpoints móveis (360px, 480px, 680px, 960px, 1200px).
- **Componentes Interativos:** Navegação hambúrguer acessível, dropdowns, botões com estados, formulários validados, modais, toasts.

### ⚡ Interatividade e Funcionalidades
- **SPA Básico:** Roteamento client-side para navegação sem recarregamento.
- **Sistema de Templates:** Engine simples para renderização dinâmica de conteúdo.
- **Validação Avançada:** Formulários com checagem em tempo real, consistência de dados (idade, CPF, e-mail único), armazenamento local simulado.
- **Máscaras de Entrada:** Formatação automática para CPF, CEP, telefone.

### ♿ Acessibilidade (WCAG 2.1 Nível AA)
- **Navegação por Teclado:** Todos os componentes focáveis e navegáveis via Tab.
- **Leitores de Tela:** ARIA labels, landmarks semânticos, estrutura adequada.
- **Contraste Mínimo:** 4.5:1 para texto normal, verificado em variáveis CSS.
- **Modo Escuro:** Toggle persistente com localStorage.
- **Alto Contraste:** Suporte para usuários com necessidades visuais especiais.
- **Skip Links:** Acesso direto ao conteúdo principal.

### 🚀 Otimização para Produção
- **Minificação:** Arquivos CSS e JS minificados disponíveis (`.min.css`, `.min.js`).
- **Compressão de Imagens:** Imagens otimizadas para web.
- **Cache Headers:** Configurado para deploy eficiente.

## Estrutura do Projeto

```
ong-plataforma-entrega-II/
├── index.html                 # Página inicial
├── cadastro.html              # Formulário de cadastro
├── projetos.html              # Lista de projetos (referenciado)
├── README.md                  # Documentação completa
├── robots.txt                 # SEO básico
├── sitemap.xml                # Mapa do site
├── assets/
│   ├── css/
│   │   ├── tokens.css         # Variáveis de design
│   │   ├── tokens.min.css     # Versão minificada
│   │   ├── base.css           # Reset e elementos globais
│   │   ├── layout.css         # Grid e responsividade
│   │   ├── components.css     # Componentes UI
│   │   └── utilities.css      # Utilitários
│   ├── js/
│   │   ├── main.js            # Inicialização geral
│   │   ├── nav.js             # Navegação mobile
│   │   ├── ui.js              # Toasts, modais, tema
│   │   ├── masks.js           # Máscaras de entrada
│   │   ├── router.js          # SPA router
│   │   ├── router.min.js      # Versão minificada
│   │   ├── templates.js       # Template engine
│   │   └── validation.js      # Validação de formulários
│   └── img/                   # Imagens otimizadas
```

## Tecnologias Utilizadas

- **HTML5:** Semântica e acessibilidade.
- **CSS3:** Custom Properties, Grid, Flexbox, Media Queries.
- **JavaScript (ES6+):** Módulos, async/await, DOM manipulation.
- **Git/GitHub:** Versionamento semântico, GitFlow, releases.

## Instalação e Execução

### Pré-requisitos
- Navegador moderno com suporte a ES6+.
- Servidor HTTP local para testes SPA (recomendado).

### Passos para Executar
1. Clone o repositório:
   ```bash
   git clone https://github.com/Badzx-tec/ong-plataforma-entrega-II.git
   cd ong-plataforma-entrega-II
   ```

2. Inicie um servidor local:
   ```bash
   python -m http.server 8000
   # Ou use qualquer servidor HTTP
   ```

3. Abra no navegador:
   ```
   http://localhost:8000/index.html
   ```

### Testes de Funcionalidades
- **Navegação:** Clique em links internos para testar SPA.
- **Modo Escuro:** Use o botão de sol/lua no header.
- **Formulário:** Preencha e submeta em "Cadastro" para validação.
- **Acessibilidade:** Navegue com Tab, teste com leitores de tela.

## Controle de Versão

Este projeto segue GitFlow:
- `main`: Código de produção.
- `develop`: Desenvolvimento ativo.
- Branches `feature/*`: Novas funcionalidades.
- Tags semânticas: `v1.0.0` (major.minor.patch).

### Histórico de Commits
- `feat:` Novas funcionalidades.
- `fix:` Correções.
- `docs:` Documentação.
- `style:` Formatação.
- `refactor:` Refatoração.

## Acessibilidade

### Conformidade WCAG 2.1 AA
- **Perceptível:** Alto contraste, alternativas textuais.
- **Operável:** Navegação teclado, tempo suficiente.
- **Compreensível:** Linguagem clara, previsibilidade.
- **Robusto:** Compatibilidade com tecnologias assistivas.

### Testes Realizados
- Navegação por teclado completa.
- Validação com WAVE e Lighthouse.
- Suporte a NVDA e JAWS.

## Otimização

### Desempenho
- CSS crítico inlinhado.
- JS carregado de forma não-bloqueante.
- Imagens lazy-loaded.

### Produção
Use arquivos `.min.css` e `.min.js` para deploy.

## Contribuição

1. Fork o projeto.
2. Crie uma branch `feature/nova-funcionalidade`.
3. Commit com mensagens semânticas.
4. Push e abra Pull Request.

## Licença

Este projeto é para fins educacionais. Consulte termos de uso.

## Contato

- **Autor:** Badzx-tec
- **Email:** contato@plataforma-ong.org
- **LinkedIn/GitHub:** [Badzx-tec](https://github.com/Badzx-tec)

---

*Desenvolvido como parte do curso de EAD Cruzeiro do Sul, demonstrando habilidades em desenvolvimento web acessível e otimizado.*

## Novas funcionalidades (Entrega III)
Adicionadas para atender à Entrega III (Interatividade e Funcionalidades):

- SPA básico (roteador) em `assets/js/router.js`: intercepta links internos, faz fetch das páginas e injeta o conteúdo de `<main id="conteudo">`, atualiza o histórico e o título da página.
- Sistema simples de templates em `assets/js/templates.js` (função `Templates.renderTemplate`) para renderizar templates JS quando necessário.
- Validação avançada em `assets/js/validation.js`: validação ao enviar o formulário de cadastro, checagem de consistência (idade mínima, CPF básico, e-mail duplicado) e armazenamento simulado em `localStorage`.
- `assets/js/masks.js` agora expõe `window.initMasks()` para reaplicar máscaras após carregamento dinâmico via SPA.

Como testar rapidamente:

1. Abra `index.html` no navegador.
2. Clique nos links internos (Projetos, Cadastro) e observe que a navegação ocorre sem recarregar a página (histórico atualizado).
3. Acesse `Cadastro` e tente submeter o formulário — validações serão mostradas; cadastros válidos são salvos no `localStorage` (simulado).

Arquivos adicionados:

- `assets/js/router.js` — SPA router
- `assets/js/templates.js` — template helper
- `assets/js/validation.js` — form validation and localStorage checks

Observação: o projeto continua sendo estático e a persistência é apenas no `localStorage` para fins de demonstração.
# Plataforma ONG — Entrega II (Estilização e Leiautes)

**O que foi adicionado nesta entrega:**

- **Design System** com `tokens.css` (≥8 cores, tipografia com ≥5 tamanhos, escala de espaçamento modular).
- **Layout principal em CSS Grid**, com **sistema de grid 12 colunas** (`row` + `col-*` e variantes responsivas).
- **Breakpoints**: 360, 480, 680, 960, 1200, 1440.
- **Flexbox** para organização interna de componentes.
- **Navegação responsiva** com **menu hambúrguer** + **submenu dropdown** acessível.
- **Componentes**: cards responsivos, botões com estados (`hover/focus/active/disabled`), formulários estilizados com validação visual, **alerts**, **toasts** e **modal**.
- **Badges/Tags** de categorização nos projetos.

## Estrutura de CSS (modular)
```
assets/css/
 ├─ tokens.css       # Variáveis e escalas (cores, tipografia, espaçamento, BPs)
 ├─ base.css         # Reset leve, elementos globais, layout de página
 ├─ layout.css       # Grid 12 colunas, utilitários de layout/responsividade
 ├─ components.css   # Nav, dropdown, botões, cards, forms, badges, alert, toast, modal
 └─ utilities.css    # Auxiliares tipográficos e spacing
```

## Como visualizar
Abra `index.html` no navegador (ou rode `python -m http.server`). Publique em GitHub Pages como na Entrega I.

## Observação de acessibilidade
- Landmarks nativos (`<header>`, `<main>`, `<footer>`), foco visível, submenu com `aria-haspopup/expanded` e fechamento ao clicar fora, modal com `aria-modal`.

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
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
# Site Natalia Rosa Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Site estático one-page + pasta `projetos/`, com seletor de 3 temas/logos da identidade Natalia Rosa.

**Architecture:** HTML estático compartilhando `assets/css/style.css` e `assets/js/main.js`. Tema via `data-theme="1|2|3"` no `<html>`, definido por script inline no `<head>` (evita flash) a partir de `localStorage['nr-theme']`. Logos SVG inline-substituídos via `<img>` com `src` trocado por tema.

**Tech Stack:** HTML5, CSS (custom properties, grid), JS vanilla, Google Fonts Source Sans 3, PyMuPDF (só para extrair logos).

**Spec:** `docs/superpowers/specs/2026-12-07-site-natalia-rosa-design.md`

## Global Constraints
- Sem build, sem dependências JS. Abre via `file://` e via servidor estático.
- Paleta: #A3553E, #CD7C5C, #D39887, #F7D1B9, #567671, #D5DCD7.
- Fonte: Source Sans 3. Copy em pt-BR, tom alegre/acessível/facilitador; nada copiado da Marina Carvalho.
- Fotos provisórias Unsplash marcadas com `<!-- TROCAR -->`. `WHATSAPP_NUMBER` em `main.js`.

## Review Focus
- Tema escolhido na home precisa persistir em `projetos/` (caminhos relativos `../assets`).
- Formulário: não avançar etapa sem campo obrigatório; WhatsApp com mensagem URL-encoded (acentos).
- Mobile (≤ 768px): menu hamburguer, grade em 1 coluna, seletor de tema não cobre botão de CTA.
- Lightbox: Esc fecha, setas navegam, clique fora fecha.
- Contraste de texto em cada tema (pêssego com texto terracota escuro).

---

### Task 1: Extrair logos do PDF
**Files:** Create `assets/img/logos/t{1,2,3}-{horizontal,vertical,simbolo}.svg`; script em scratchpad.
- [ ] Recortar com `page.get_svg_image()` + clip nas regiões das págs 34/35/36 (abaixo dos rótulos AlteHaas), remover retângulo de fundo e rótulos.
- [ ] Gerar também variantes de cor: cada logo em `currentColor`-compatível (fill trocado por cor do tema escuro e claro): `t{n}-{tipo}-dark.svg` / `-light.svg`.
- [ ] Verificar: abrir os SVG em headless Edge → screenshot legível.

### Task 2: Base CSS + temas + seletor
**Files:** `assets/css/style.css`, `assets/js/main.js`
**Produces:** vars `--c-primary --c-bg --c-surface --c-accent --c-ink --c-on-primary`; `setTheme(n)`; classe `.theme-switcher`; `.reveal` (IntersectionObserver); `.blob` SVG shapes.
- [ ] Verificar: screenshot da home nos 3 temas.

### Task 3: Home `index.html`
Seções na ordem do spec, header fixo com âncoras + "Projetos", contadores animados (`data-count`), depoimentos, bairros, rodapé.
- [ ] Verificar: screenshots desktop e mobile.

### Task 4: Modal de orçamento (5 etapas → WhatsApp)
**Produces:** `openQuote()` disparado por `[data-quote]`. Etapas: tipo de imóvel, serviço, metragem+bairro, prazo, contato (nome, WhatsApp, e-mail, consentimento). Envio: `window.open('https://wa.me/'+WHATSAPP_NUMBER+'?text='+encodeURIComponent(msg))`.
- [ ] Verificar: validação bloqueia etapa vazia; mensagem gerada contém todas as respostas.

### Task 5: Pasta `projetos/`
`projetos/index.html` (grade masonry de 4+ cards), `projetos/<slug>.html` x4 com galeria + lightbox (`initLightbox()`).
- [ ] Verificar: tema persiste; lightbox Esc/setas.

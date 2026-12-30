---
name: visual-standard
description: Reference for maintenance, styling, and creation of pages under the Rede Salomão design standard (Manual de Identidade Visual v1.0).
---

# Rede Salomão — Padrão Visual e Diretrizes de Design

Referência oficial de design e arquitetura para manutenção, estilização e criação de páginas no portal da **Rede Salomão** (`redesalomao.com.br`).
Frentes assistenciais principais: **Residencial Terapêutico (SRT)**, **Residência Inclusiva (SRI)** e **ILPIs (Em Breve)**. A frente corporativa **Marketing Salomão (B2B)** é mantida exclusivamente via coluna *Institucional e Ecossistema* no rodapé.

> Fontes da verdade: `tailwind.config.js`, `app/globals.css` e os módulos SSOT em `app/config/` (`site.config.js`, `units.config.js`, `services.config.js`, `faq.config.js`, `navigation.config.js`, `whatsapp.config.js`, `seo.config.js`).

---

## 1. Design Tokens (Manual da Marca v1.0)

| Token | Hex | Uso |
|---|---|---|
| `brand-green` | `#0F3B25` | Verde Salomão / Floresta — fundo institucional escuro e headings no claro |
| `brand-green-dark` | `#082114` | Verde Sombra — fundo dark mode, cards sobre verde |
| `brand-green-light` | `#184C32` | Hover e superfícies elevadas no modo escuro |
| `brand-gold` | `#C9A86A` | Dourado Metálico — botões primários (com texto `brand-green`), acentos |
| `brand-gold-light` | `#E5C383` | Dourado Suave — hover, eyebrows/textos sobre fundo verde |
| `brand-gold-dark` | `#9C7E3C` | Bordas e detalhes sutis |
| `brand-gold-text` | `#7A5E26` | Dourado acessível WCAG AA (`5.3:1`) para textos sobre fundo Off-White |
| `brand-offwhite` | `#F4F5F0` | Off-White Parede — fundo claro / texto sobre verde |
| `brand-divider` | `#E0E3DD` | Cinza Divisor — bordas e separadores no claro |
| `brand-ink` | `#222B25` | Grafite Leitura — texto de corpo em modo claro |

**Regra de contraste WCAG 2.1 AA:** nunca usar `text-brand-gold` (`#C9A86A`) diretamente para textos pequenos sobre `#F4F5F0`; usar `text-brand-gold-text dark:text-brand-gold-light`. Botões `bg-brand-gold` sempre usam texto `text-brand-green` (`5.5:1`).

---

## 2. Tipografia

- **`font-serif`** — Playfair Display (`--font-serif`): títulos, headings e `SALOMÃO`.
- **`font-sans`** — Montserrat (`--font-montserrat`): corpo (`>= 16px`, `line-height: 1.6`), navegação, UI e prefixo `REDE`.
- **`font-script`** — Dancing Script (`--font-script`): slogan *"Respeitando o normal de cada um"* abaixo do emblema circular.

---

## 3. Shell Global Único e Navegação

- Montado globalmente em `app/layout.js` (`<SiteHeader />`, `<main id="conteudo">`, `<WhatsAppButton />`, `<SiteFooter />`). **Nunca** instanciar navbars ou footers próprios por página.
- **`BrandLogo.jsx`:** renderiza os emblemas circulares (`logo-rede-light.webp` e `logo-rede-dark.webp`) sem duplicar texto acessível (`aria-label` único no `<Link>` pai).
- **`Breadcrumbs.jsx` + `ServiceSubnav.jsx`:** subnavegação contextual para rotas de `SRT` e `SRI`.
- **`EmergencyNotice.jsx`:** aviso de urgência psiquiátrica (SAMU 192 / CVV 188 / UPA / CAPS).

---

## 4. Fonte Única de Verdade (SSOT)

- **Unidades:** editar exclusivamente `app/config/units.config.js` (`ACTIVE_UNITS` e `UPCOMING_UNITS`). Todos os cards, páginas de estrutura, `/unidades`, `/contato`, `/parcerias-publicas`, `/apresentacao`, rodapé, sitemap e JSON-LD derivam desse arquivo.
- **WhatsApp:** `app/config/whatsapp.config.js` (número central único `5547988080041` / `(47) 98808-0041`).
- **Endpoint de Contato e Leads:** `POST /api/lead` aceita `origin: "contato"` (com aceite obrigatório LGPD) e `origin: "marketing"`.

---

## 5. Acessibilidade e Ícones

- Biblioteca única de ícones: **react-icons** (`react-icons/fa`).
- Exatamente um `<h1>` por página; alvos de toque mínimos `44x44px`; accordions com `<button type="button" aria-expanded aria-controls>`; foco visível `:focus-visible`.
- Terminologia obrigatória LBI (Lei nº 13.146/2015): sempre **Pessoas com Deficiência (PcD)** — nunca termos obsoletos.

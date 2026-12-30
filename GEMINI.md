# Salomão Site (Rede Salomão)

Este é um projeto Next.js (App Router) que serve como o portal institucional da **Rede Salomão** (`redesalomao.com.br`), abrangendo serviços de **Residencial Terapêutico (SRT)**, **Residência Inclusiva (SRI)** para Pessoas com Deficiência (PcD) e **ILPIs (Em breve)** em Santa Catarina, além da página corporativa **Marketing Salomão (B2B)** acessível exclusivamente pelo rodapé (*Institucional e Ecossistema*).

## Visão Geral do Projeto

- **Tecnologias Principais:** Next.js 16 (App Router), React 19, Tailwind CSS 3, Framer Motion, `react-icons`, Sharp.
- **Arquitetura (SSOT — Fonte Única de Verdade):** Todos os dados de unidades, endereços, serviços, FAQ, navegação, WhatsApp e JSON-LD são centralizados em `app/config/` para evitar divergências e maximizar o reaproveitamento.
- **Shell Global Único:** `app/layout.js` monta globalmente `SiteHeader`, `<main id="conteudo">`, `WhatsAppButton` e `SiteFooter` em 100% das rotas. Subpáginas de SRT e SRI utilizam `Breadcrumbs` e `ServiceSubnav` sem jamais substituir o header principal.

## Comandos de Desenvolvimento

- **Ambiente de Desenvolvimento:** `npm run dev`
- **Build de Produção:** `npm run build`
- **Iniciar Servidor de Produção:** `npm run start`
- **Linting:** `npm run lint` (`eslint .` via `eslint.config.mjs`)

## Convenções de Desenvolvimento

### Estilização (Manual da Marca v1.0 & WCAG 2.1 AA)
O projeto utiliza tokens oficiais `brand.*` em `tailwind.config.js` e variáveis CSS em `app/globals.css` (Verde Salomão `#0F3B25`, Verde Sombra `#082114`, Dourado Metálico `#C9A86A`, Dourado Suave `#E5C383`, Dourado acessível `#7A5E26`, Off-White `#F4F5F0`, Cinza Divisor `#E0E3DD` e Grafite `#222B25`), com suporte a modo claro/escuro via classe `.dark`. Consulte `.agents/skills/visual_standard/SKILL.md` para detalhes.

### Adicionando ou Alterando Conteúdo
- **Unidades (ativas e em expansão):** edite exclusivamente `app/config/units.config.js` (`ACTIVE_UNITS` e `UPCOMING_UNITS`).
- **Dados institucionais e contatos:** edite `app/config/site.config.js` e `app/config/whatsapp.config.js` (WhatsApp central único `(47) 98808-0041`).
- **Serviços, rotina diária e admissão:** edite `app/config/services.config.js`.
- **Perguntas frequentes:** edite `app/config/faq.config.js`.
- **Navegação e rodapé:** edite `app/config/navigation.config.js`.
- Evite duplicar componentes; prefira reutilizar os blocos em `app/components/shared/` e `app/components/layout/`.

### Acessibilidade e Terminologia
- Utilize sempre **Pessoas com Deficiência (PcD)** em conformidade com a LBI (Lei nº 13.146/2015).
- Mantenha exatamente um `<h1>` por página, alvos de toque mínimos de `44x44px` e ícones exclusivamente via `react-icons/fa`.

## Estrutura de Diretórios Relevante

- `app/`: Rotas, API (`/api/lead`), sitemap, robots e layout raiz.
  - `config/`: Fonte Única de Verdade (`site`, `units`, `services`, `faq`, `navigation`, `whatsapp`, `seo`, `analytics`).
  - `components/layout/`: Shell global (`SiteHeader`, `SiteFooter`, `BrandLogo`, `Breadcrumbs`, `ServiceSubnav`, `ThemeToggle`, `WhatsAppButton`, `GoldMesh`, `JsonLd`, `GTagComponent`).
  - `components/shared/`: Blocos reutilizáveis (`ServicePageTemplate`, `UnitCard`, `FaqAccordion`, `GuidedTriage`, `DailyRoutineTimeline`, `EmergencyNotice`, `ImageLightbox`).
  - `components/root/` e `components/rt/`: Componentes específicos de Home/Sobre, Transtornos Atendidos, Materiais e Galerias de Estrutura.
  - `images/`: Imagens organizadas por módulo (`layout`, `units`, `rt`, `ri`, `home`).
- `public/`: Assets estáticos (backgrounds e imagem OG/SEO).

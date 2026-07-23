# Renovia — Design System

**Renovia** is building the **operating system for hotel asset monetization**. It helps independent hotels unlock new revenue streams by turning underutilized assets — premium room upgrades, ancillary services, and especially surplus **FF&E** (Furniture, Fixtures & Equipment) inventory — into measurable income. The thesis: the future of hospitality is not only higher occupancy, but higher **profitability per square meter, per room, per asset**. Renovia starts in **Latin America**, partnering with independent hotels on practical, data-driven tools that generate immediate financial impact, with a long-term goal of becoming the leading global Hotel Asset Monetization Platform.

This design system encodes Renovia's brand and product surfaces so any agent or designer can produce on-brand interfaces, decks, and assets.

## Sources provided
- **Company description & positioning** (see intro above) — the primary brief.
- **7 brand-context photographs** (`uploads/…`, copied to `assets/img/`): FF&E warehouses, an inventory/cataloging app on a tablet, a loading dock, a hotel lobby handshake, a warehouse walkthrough, and a hotel-room-to-warehouse composite. These are AI-generated context images, **not** product screenshots.
- **No logo, no codebase, no Figma, no slide template were supplied.** The visual system below is therefore an original, from-scratch direction derived from the brand description and the mood of the imagery. See **Caveats**.

---

## CONTENT FUNDAMENTALS
How Renovia writes.

- **Voice:** Confident, precise, operator-to-operator. Renovia speaks to hotel owners and asset managers as financial peers, not as a vendor pitching.
- **Financially concrete:** Every claim is tied to a measurable number. Prefer "$482K recovered YTD" over "significant savings". Numbers are the hero — set them in mono with tabular figures.
- **Person:** Uses **"you"** for the customer ("assets **you** already own") and **"we"** for Renovia's mission. Warm but not casual.
- **Casing:** Sentence case for headlines and UI labels. UPPERCASE only for small mono eyebrows/overlines and status badges (e.g. `RECOVERED REVENUE (YTD)`, `GRADE-A`).
- **Tone:** Grounded, operational, quietly ambitious. It treats hospitality as a business of margins, not just experiences — but keeps hospitality warmth.
- **No emoji.** No exclamation-driven hype. Avoid buzzwords ("synergy", "revolutionary"). Avoid startup breathlessness.
- **Signature framing:** the reframe — *"Not just more heads in beds — more profit from every square meter."* Renovia repeatedly contrasts the old metric (occupancy) with its metric (asset profitability).
- **Bilingual context:** Spanish surfaces are common (product screenshots show "Inventario"). Keep Spanish natural where used; don't machine-translate awkwardly.

**Example headline + sub:**
> **Monetize every asset.**
> *The operating system for hotel asset monetization.*

**Example UI microcopy:** "92 idle assets are ready to monetize · Estimated recovery value **$18,400**."

---

## VISUAL FOUNDATIONS

**Overall vibe:** warm, editorial, and operational — premium hospitality meets a serious financial tool. Think a well-run boutique hotel's back office: warm woods, cream linen, brass fixtures, but with the clarity of a data product.

- **Color:** A warm, paper-like neutral base (**Sand**, never pure grey/white), a deep evergreen primary (**Pine** — trust, operations, the "green" of recovered money), and a warm **Brass** accent (drawn from the lobby luggage-cart brass — premium hospitality highlight, used sparingly for high-emphasis CTAs and figures). Status colors are muted and warm-leaning, never neon. Max 1–2 background colors per surface. See `tokens/colors.css`.
- **Type:** Three families. **Newsreader** (editorial serif) for display/headlines — carries the hospitality warmth. **Hanken Grotesk** for all UI and body — clean, dense, operational. **JetBrains Mono** for data: inventory SKUs, currency, metrics, timestamps, eyebrows. Numbers use `tabular-nums`. See `tokens/typography.css`.
- **Spacing:** 4px base grid (`--space-1`…`--space-24`). Generous but not airy — product surfaces are data-dense.
- **Backgrounds:** Solid warm neutrals (`--surface-page` sand) and, for emphasis moments, a deep Pine section (`--pine-700`) or a subtle Pine wash (`--surface-tint`). **No gradients**, no busy patterns. Full-bleed **photography** is the main "texture" — used documentary-style.
- **Imagery:** Warm, natural-light, documentary photography of real operations — warehouses, cataloging, logistics, hotel interiors. Slightly warm/neutral grade, never cold or heavily filtered. People are operators at work. Captioned in small mono uppercase over a soft protection shadow. See `assets/img/`.
- **Animation:** Restrained. Fades and short translate-ups (`--dur-fast` 120ms / `--dur-base` 200ms) on `--ease-out`. Cards lift 2px on hover. No bounces, no spring, no attention-grabbing motion.
- **Hover states:** Primary buttons darken (Pine 500 → 600); secondary buttons gain a stronger border + faint sand fill; ghost buttons get a Pine wash; cards raise shadow (`sm` → `lg`) and translate up 2px.
- **Press states:** Buttons translate down 1px (`translateY(1px)`). No color inversion.
- **Borders:** Hairline warm borders (`--border-subtle`/`--border-default`, sand family). 1px, occasionally 1.5px on form controls. Borders do the structural work; shadows are secondary.
- **Shadows:** Warm, **brown-tinted** (`rgba(40,32,20,…)`) — never grey or blue. Five-step scale from `xs` (hairline lift) to `xl` (modal). Soft and low-contrast.
- **Radii:** Restrained/architectural. `xs` 3px (checkboxes) → `sm` 6px → `md` 10px (buttons, inputs) → `lg` 14px (cards) → `xl` 20px (modals) → `pill`. Never fully rounded "bubbly" UI.
- **Cards:** Warm white (`--surface-card`), 1px subtle border, soft `sm` shadow, `lg` radius, 24px default padding. **No colored left-border accents.** Variants: `card`, `elevated`, `tint`, `inset`, `outline`.
- **Transparency & blur:** Used only for the modal scrim (`rgba(28,26,22,0.45)` + 2px blur). No frosted-glass elsewhere.
- **Layout:** Fixed 248px Pine sidebar for the app; content on sand. Container max ~1200px for marketing. Data-dense grids (3–4 columns) for inventory.
- **Data display:** Metrics are large mono numerals with a small semantic delta (▲ green up / ▼ red down). This is a signature Renovia pattern (see `StatCard`).

---

## ICONOGRAPHY
- **Icon set: [Lucide](https://lucide.dev)** — 1.5px stroke, rounded joins, geometric-humanist. Chosen for its restrained, architectural feel that matches the brand. **This is a substitution** (no icon assets were supplied); if Renovia adopts a house set, swap it here.
- **Delivery:** the `Icon` component renders Lucide SVGs via CSS `mask` from `cdn.jsdelivr.net/npm/lucide-static`, so glyphs inherit `currentColor` and any size. No icon font.
- **Common glyphs:** `package`, `warehouse`, `truck`, `tag`, `trending-up`, `dollar-sign`, `scan-line`, `qr-code`, `armchair`, `bed-double`, `layout-dashboard`, `sparkles` (AI valuation).
- **No emoji.** No unicode-character icons. Status is communicated with `Badge` (colored pill + optional dot), not glyphs.
- **Logo:** none supplied — see Caveats. Wherever a mark is needed, set the wordmark **"Renovia."** in Newsreader with a Brass period. See `guidelines/brand-wordmark.card.html`.

---

## Index / manifest
Root:
- `styles.css` — **the entry point consumers link.** `@import` manifest only.
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `layout.css` (spacing/radius/shadow/motion/layout), `base.css` (reset + link + eyebrow/data helpers).
- `assets/img/` — 7 brand-context photographs.
- `thumbnail.html` — homepage tile.
- `SKILL.md` — Agent-Skill wrapper.

**Components** (`components/`, namespace `window.RenoviaDesignSystem_<hash>`):
- `core/` — **Button**, **IconButton**, **Icon**, **Badge**, **Tag**, **Card**
- `forms/` — **Input**, **Select**, **Checkbox**, **Radio**, **Switch**
- `navigation/` — **Tabs**
- `feedback/` — **Dialog**, **Toast**, **Tooltip**
- `data/` — **StatCard**

**Intentional additions** (no source component library existed):
- **Icon** — wrapper for the Lucide glyph set (needed to use icons at all).
- **StatCard** — domain KPI tile; the metric-with-delta pattern is central to Renovia dashboards.

**Guidelines / specimen cards** (`guidelines/*.card.html`) — Colors, Type, Spacing, Brand groups on the Design System tab.

**UI kits** (`ui_kits/`):
- `platform/` — the **Renovia Platform** web app: interactive shell with **Overview** (revenue dashboard), **Inventory** (filterable asset catalog), and **Asset detail** (valuation & listing). Files: `index.html`, `Sidebar.jsx`, `TopBar.jsx`, `DashboardScreen.jsx`, `InventoryScreen.jsx`, `AssetDetailScreen.jsx`, `data.js`.

---

## Caveats
- **No logo was provided.** The wordmark "Renovia." (Newsreader + brass period) is a typographic placeholder, not an official mark. Replace when a real logo exists.
- **Fonts load from the Google Fonts CDN** (`tokens/fonts.css`) rather than self-hosted woff2. For production/offline, download the woff2 files into `assets/fonts/` and swap the `@import` for local `@font-face` rules.
- **Icons are Lucide (a substitution).** No house icon set was supplied.
- **Product screens are original** — no codebase or Figma existed, so the Platform UI is an informed interpretation of the described product (cataloging → valuation → listing → recovery), grounded in the brand imagery, not a recreation of a real Renovia UI.
- **Imagery is AI-generated context** from the brief, reused across catalog cards for demonstration. Replace with real asset photography in production.

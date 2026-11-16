# Design System & Token Reference

> **Adopted from [blakk.my.id](https://www.blakk.my.id/)** — Minimal Architectural Editorial

## 1. Palette Architecture

| Role | Token | Hex Value | RGB / Description |
|---|---|---|---|
| **Background Utama (Primary Canvas)** | `--color-canvas` | `#EDEEF0` | `rgb(237, 238, 240)` — Architectural warm porcelain gray studio tone |
| **Warna Utama (Primary Ink / Text / Obsidian)** | `--color-ink` / `--color-dark` | `#0A0A0A` | `rgb(10, 10, 10)` — Deep solid architectural black for titles & dark CTAs |
| **Warna Kedua: Surface (Cards / Panels)** | `--color-elevated` | `#FFFFFF` | `rgb(255, 255, 255)` — Crisp white elevated cards |
| **Warna Kedua: Section Recess** | `--color-surface` | `#E5E6E9` | `rgb(229, 230, 233)` — Secondary section divider backgrounds |
| **Warna Kedua: Muted Text** | `--color-muted` | `#737373` | `rgb(115, 115, 115)` — Neutral editorial gray for metadata & monospace labels |
| **Borders (Hairlines)** | `--color-border-subtle` | `#DCDDE1` | Subtle divider border lines |
| **Warna Accent Utama (Signature Violet)** | `--color-brand-magenta` | `#684AFF` | `rgb(104, 74, 255)` — Electric Royal Violet / Ultraviolet from Blakk |
| **Warna Accent Hover** | `--color-brand-magenta-hover` | `#5235E8` | `rgb(82, 53, 232)` — Deepened ultraviolet interaction state |
| **Soft Accent Background (Tags / Badges)** | `--color-orange` | `#EEECFF` | `rgb(238, 236, 255)` — Soft lavender violet tint for pill highlights |
| **Soft Accent Border** | `--border-accent-soft` | `#D0C8FF` | Soft violet pill border line |
| **Dark Accent Text on Soft Tint** | `--ink-accent-deep` | `#4929D6` | Accessible high-contrast violet text on light badges |

## 2. Typography Pairings

- **Editorial Serif:** `Instrument Serif` (Headlines, signature chapter titles, hero statements)
- **Display Sans:** `Montserrat` / `Plus Jakarta Sans` (Section headers, cards, navigation)
- **Monospace Metadata:** `ui-monospace` (Lesson badges, timing indicators, indexes)

## 3. Quality & Linter Compliance

- **Style Mode:** `minimal-editorial`
- **Lint Status:** `FAIL=0 WARN=0`

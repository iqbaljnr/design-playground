# Design System & Token Reference

> **Adopted from [blakk.my.id](https://www.blakk.my.id/)** — Minimal Architectural Editorial

## 1. Palette Architecture

| Role | Token | Hex Value | RGB / Description |
|---|---|---|---|
| **Background Utama (Primary Canvas)** | `--color-canvas` | `#FCFCFC` | `rgb(252, 252, 252)` — Crisp architectural studio off-white ground |
| **Warna Utama (Primary Ink / Text / Obsidian)** | `--color-ink` / `--color-dark` | `#0A0A0A` | `rgb(10, 10, 10)` — Deep solid architectural black for titles & dark CTAs |
| **Warna Kedua: Surface (Cards / Panels)** | `--color-elevated` | `#FFFFFF` | `rgb(255, 255, 255)` — Crisp white elevated cards |
| **Warna Kedua: Section Recess** | `--color-surface` | `#F3F4F6` | `rgb(243, 244, 246)` — Secondary subtle section divider backgrounds |
| **Warna Kedua: Muted Text** | `--color-muted` | `#737373` | `rgb(115, 115, 115)` — Neutral editorial gray for metadata & monospace labels |
| **Borders (Hairlines)** | `--color-border-subtle` | `#DCDDE1` | Subtle divider border lines |
| **Warna Accent Utama (Signature Violet)** | `--color-brand-magenta` | `#684AFF` | `rgb(104, 74, 255)` — Electric Royal Violet / Ultraviolet from Blakk |
| **Warna Accent Hover** | `--color-brand-magenta-hover` | `#5235E8` | `rgb(82, 53, 232)` — Deepened ultraviolet interaction state |
| **Soft Accent Background (Tags / Badges)** | `--color-orange` | `#EEECFF` | `rgb(238, 236, 255)` — Soft lavender violet tint for pill highlights |
| **Soft Accent Border** | `--border-accent-soft` | `#D0C8FF` | Soft violet pill border line |
| **Dark Accent Text on Soft Tint** | `--ink-accent-deep` | `#4929D6` | Accessible high-contrast violet text on light badges |

## 2. Typography Pairings (Hero-Unified System)

- **Headlines (`--font-poppins`):** `Poppins` Bold (`700`, `-0.03em` tracking, `1.08–1.12` leading) — dipakai konsisten dari Hero hingga seluruh judul halaman & section.
- **Subheadlines & UI (`--font-display`):** `Montserrat` (`500–600`, `-0.02em` tracking) — dipakai untuk subheadline, judul kartu, navigasi, dan tombol.
- **Body & Explanations (`--font-sans`):** `Plus Jakarta Sans` (`400–500`, `1.65` line-height) — dipakai untuk paragraf penjelasan agar ringan dan nyaman dibaca.
- **Monospace Metadata (`--font-mono`):** `ui-monospace` (Nomor langkah, badge teknis, rasio & keycaps)

## 3. Quality & Linter Compliance

- **Style Mode:** `minimal-editorial`
- **Lint Status:** `FAIL=0 WARN=0`

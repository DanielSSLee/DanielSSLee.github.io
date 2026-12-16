# Design System — Seung Sik Lee (`DanielSSLee.github.io`)

## 1. Design Philosophy & References

- **Core Aesthetic:** Precision dark-mode Bento engineering portfolio.
- **System Influences:**
  - **Linear:** Tight typographic hierarchy, high-contrast headline tracking, subtle directional surface gradients, and disciplined restraint (1 primary accent).
  - **Raycast:** Crisp 1px hairlines, inner top-edge highlights (`inset 0 1px 0`), and keyboard-first/command-oriented interaction polish.
  - **Vercel:** Monochrome foundation (`#09090b` / `#111113`), generous negative space, and surgical data/metric framing.
  - **GitHub:** Monospaced technical metadata, status badges, and scannable repository/project links.
- **Curated Award-Winner Craft Elements (Use ONLY these 4):**
  1. **Cursor-Tracking Radial Spotlight (Raycast/Linear style):** A subtle, low-opacity radial glow (`rgba(255, 255, 255, 0.04)`) that follows the pointer across card borders without washing out text.
  2. **Staggered Entrance Choreography:** Above-the-fold Bento tiles fade and rise (`translateY(10px) -> 0`) in a rapid 40ms stagger on initial load, then stay completely still.
  3. **Tactile Micro-Interactions:** 150ms cubic-bezier transitions on hover/active states, crisp border illumination, and instant visual confirmation on interactive triggers (such as `Copy Email` or `Quick View ⤢`).
  4. **Subtle Noise / Grain Texture Overlay:** A 2%–3% static SVG noise layer on the page background to eliminate flat digital banding and add tactile depth.
- **Explicit Anti-Patterns (Do NOT Include):**
  - No custom cursors, cursor trails, or magnetic buttons that hijack pointer physics.
  - No scroll-jacking, horizontal scroll traps, or heavy WebGL/3D canvases that slow down mobile or GitHub Pages load times.
  - No continuous looping background animations or multi-color neon gradients.

---

## 2. Color Tokens

- **Canvas & Surfaces:**
  - `--bg-canvas`: `#09090b` (Deep obsidian base)
  - `--bg-surface`: `#111115` (Default Bento card fill)
  - `--bg-surface-elevated`: `#16161d` (Card hover & modal surface)
  - `--bg-pill`: `#0d0d11` (Tech stack tags & metric wells)
- **Borders & Highlights:**
  - `--border-subtle`: `rgba(255, 255, 255, 0.08)` (1px structural hairline)
  - `--border-hover`: `rgba(255, 255, 255, 0.18)` (Active/hover illumination)
  - `--inner-highlight`: `inset 0 1px 0 0 rgba(255, 255, 255, 0.06)` (Top-edge light catch)
- **Typography:**
  - `--text-primary`: `#f4f4f5` (Headings & primary titles)
  - `--text-secondary`: `#a1a1aa` (Descriptions & body copy)
  - `--text-muted`: `#71717a` (Eyebrows, timestamps, secondary hints)
- **Accent & Semantic:**
  - `--accent-primary`: `#38bdf8` (Single cool-cyan technical accent for primary CTAs & active links)
  - `--status-online`: `#22c55e` (Availability / active system indicator)

---

## 3. Typography

- **Primary Sans:** `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
  - **Hero H1:** `clamp(1.75rem, 3.2vw, 2.5rem)`, weight `650`, tracking `-0.03em`, line-height `1.18`.
  - **Card H2:** `1.2rem`, weight `600`, tracking `-0.02em`, line-height `1.3`.
  - **Body Copy:** `0.94rem`, weight `400`, line-height `1.6`, max width `62ch`.
- **Technical Monospace:** `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace`
  - Used strictly for eyebrow labels, tech stack pills, metrics, and keyboard shortcuts (`0.75rem`–`0.82rem`).

---

## 4. Layout & Bento Architecture

- **Container:** Max width `1120px`, horizontal padding `1.5rem`.
- **Grid System:** 3-column CSS Grid (`repeat(3, 1fr)`), `1rem` (`16px`) uniform gap.
  - **Desktop (`> 900px`):** 3 columns (`span-3` hero, `span-2` featured system, `span-1` supporting cards).
  - **Tablet (`600px–900px`):** 2 columns (`span-3` and `span-2` collapse to `span-2`).
  - **Mobile (`< 600px`):** Single column stack (`1fr`).
- **Card Geometry:** `16px` border radius, `1.5rem` internal padding, `1px` border + `--inner-highlight`.

---

## 5. Motion & Accessibility Rules

- **Easing:** `cubic-bezier(0.16, 1, 0.3, 1)` for entrances/modals; `150ms ease` for hover states.
- **Reduced Motion:** Wrap all entrance and spotlight effects in `@media (prefers-reduced-motion: no-preference)`.
- **Performance Budget:** Zero external animation libraries; CSS transitions + `< 30 lines` of vanilla JS for pointer spotlight coordinates.

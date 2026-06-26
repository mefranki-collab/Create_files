# Plan: Old Hollywood Black & Gold Background

## Context
The user wants a full-page decorative background scene styled around the Golden Age of Hollywood (1920s–1950s). The motif is strictly black and gold — a rich, theatrical palette. The scene should evoke the era through recognizable artifacts and silhouetted figures, rendered entirely in React/CSS without external image dependencies (SVG inline illustrations + CSS textures).

---

## Aesthetic Stance

**Stance:** Archival-theatrical — film palace meets movie poster. Think Mann's Chinese Theatre lobby card, Paramount gate brass, vintage Photoplay magazine.

**Palette:**
- Background: near-black `#0a0805`
- Gold primary: `#c9a84c`
- Gold bright: `#f0d060`
- Gold dark: `#8b6914`
- Cream text: `#f5ead0`
- Muted warm gray: `#3a2e1e`

**Fonts (Google Fonts):**
- Display/headings: **Playfair Display** — period-appropriate, ornate serif
- Body/labels: **Cinzel** — Roman-inspired all-caps, monumental — for titles and ornamental text
- Accent: **IM Fell English** — aged italic for pull quotes or artifact labels

---

## What Gets Built

A single full-viewport React component (`App.tsx`) that serves as an atmospheric scene:

### 1. Background layers (CSS)
- Deep black-brown radial gradient ground
- Subtle film-grain noise texture via SVG `feTurbulence` filter applied as a pseudo-element
- Gold-tinted corner vignettes using CSS radial gradients

### 2. Decorative border frame
- Art Deco–style ornamental border around the viewport
- Double-rule lines with corner ornaments (SVG or Unicode box-drawing characters)
- Gold `border` + inner rule pattern

### 3. Artifact silhouettes (inline SVG)
Distributed across the canvas in an asymmetric composition:
- **Film reel** (left side, large) — circular SVG with spokes and sprocket holes
- **Clapperboard** (upper right) — classic slate geometry
- **Movie camera** (lower right) — vintage boxy profile
- **Director's chair** (lower left) — folding silhouette
- **Film strip** running across bottom — horizontal strip with frame rectangles

### 4. Star silhouettes
- 2–3 glamour-era figure silhouettes (standing, posed) in solid dark gold
- Positioned mid-canvas with subtle glow

### 5. Typography centerpiece
- "HOLLYWOOD" or a stylized marquee title in Playfair Display / Cinzel
- Animated gold shimmer using CSS `@keyframes` on a gradient mask
- Subtitle line in IM Fell English italic: *"The Golden Age of Cinema"*

### 6. Marquee lights / star field
- Small CSS `radial-gradient` dots scattered across bg simulating distant marquee bulbs
- Subtle `animation: pulse` stagger on a handful of them

### 7. Gold ornamental dividers
- Horizontal rule with centered diamond SVG motif
- Used to separate the title area from the artifact zone

---

## Files to Modify

| File | Change |
|------|--------|
| `src/styles/fonts.css` | Add Google Fonts imports (Playfair Display, Cinzel, IM Fell English) |
| `src/styles/theme.css` | Update tokens: background → `#0a0805`, foreground → `#f5ead0`, primary → `#c9a84c`, accent → `#f0d060`, card → `#1a1208`, border → `rgba(201,168,76,0.3)` |
| `src/app/App.tsx` | Full implementation — scene layout with SVG artifacts, typography, animations |

---

## Implementation Notes

- All SVGs are inline JSX — no external files, no `<img>` tags
- Animations: CSS keyframes for shimmer (text), pulse (lights), and float (film reel subtle bob) — no Framer Motion needed for decorative ambient animation
- No interactivity required; this is a purely atmospheric scene
- Responsive: artifacts reposition/resize at ≤768px using Tailwind `sm:` breakpoints; the frame border scales with viewport units

---

## Verification

1. Dev server starts without errors
2. Full-viewport deep black background renders with gold artifacts visible
3. "HOLLYWOOD" title shows gold shimmer animation
4. Film reel, clapperboard, camera, and strip silhouettes are visible and well-composed
5. No console errors; all fonts load from Google Fonts

# ClipFlow AI Design System

## Overview

ClipFlow AI is a desktop-first AI-powered creative tool for editing and enhancing short-form video content. This design system provides the foundational tokens, components, and patterns used across the product.

**Design language:** Dark, premium aesthetic with Logitech G Streamlabs branding. Deep neutral backgrounds, mint green (`#80F5D2`) accent, borderless surfaces differentiated by background contrast, and subtle glow animations that communicate real-time AI processing.

---

## Architecture

```
clipflow-design-system/
  tokens/
    colors.json          # DTCG-format color primitives + semantic aliases
    primitives.json      # Spacing, radius, typography, shadow, motion
    figma-variables.json # Figma Variables API-ready format (collections/modes)
  components/
    tokens.css           # CSS custom properties generated from token JSONs
    Button.tsx           # Button with 5 variants, 3 sizes, icon/loading states
    Card.tsx             # Card with 5 variants: default/elevated/outlined/gradient/glass
    Avatar.tsx           # Avatar with image/initials/icon, ring, status indicator
    Badge.tsx            # Badge with 7 color variants, dot indicator
    Input.tsx            # Input with label, hint, error, icons
    Toggle.tsx           # Toggle switch with 2 sizes, controlled/uncontrolled
    Slider.tsx           # Range slider with label and value display
    IconButton.tsx       # Icon-only button with 4 variants, badge support
    SegmentedControl.tsx # Tab-like selector with N options
    ProgressBar.tsx      # Progress bar with 4 variants, animated fill
    Chip.tsx             # Tag/chip with 4 variants, removable
    Tooltip.tsx          # Hover tooltip with 4 positions
    ResizeHandle.tsx     # Panel resize grip (horizontal/vertical)
    DragHandle.tsx       # Drag-to-dock grip with 3 dots
    DropZone.tsx         # Dashed border drop target indicator
    index.ts             # Barrel export for all components
  skills/
    DESIGN-SYSTEM.md     # This file — integration guide
  figma/
    code-connect.json    # Figma Code Connect mappings
  .github/
    workflows/           # CI/CD for token sync
```

---

## Token System

### Color Primitives

| Scale | Description | Key Values |
|-------|-------------|------------|
| **Neutral** | Background/surface palette (11 stops) | 50→950, primary dark: `#09090D` |
| **Mint** | Primary accent (10 stops) | 50→900, hero: `#80F5D2` |
| **Teal** | Supporting accent | hero: `#009688` |
| **Coral** | Destructive/warning | hero: `#FF4D3A` |

### Semantic Tokens (Dark mode defaults, Light mode supported)

| Token | Dark | Purpose |
|-------|------|---------|
| `bg/primary` | neutral-900 `#09090D` | App background |
| `bg/secondary` | neutral-800 `#101014` | Panels, sidebars |
| `bg/tertiary` | neutral-700 `#17171D` | Cards, inputs |
| `bg/elevated` | neutral-600 `#1E1E26` | Modals, popovers |
| `accent/primary` | mint-300 `#80F5D2` | CTA buttons, active states |
| `accent/secondary` | mint-500 `#31C3A2` | Secondary actions, gradients |
| `text/primary` | `#F0F0F2` | Headings, body |
| `text/secondary` | `#8E8E96` | Descriptions, labels |
| `text/muted` | `#5A5A64` | Placeholders, disabled |
| `text/onAccent` | `#09090D` | Text on mint accent buttons |
| `border/subtle` | `rgba(255,255,255,0.04)` | Dividers, card borders |

### Gradients

| Name | Value | Use |
|------|-------|-----|
| `gradient-primary` | `mint-300 → mint-500` | CTA buttons, hero elements |
| `gradient-warm` | `mint-200 → mint-700` | Cards, backgrounds |
| `gradient-surface` | `neutral-800 → neutral-950` | Panel backgrounds |
| `gradient-glow` | radial mint at 20% | Ambient glow behind active elements |

### Spacing (Base 2px)

`0, 2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128`

### Border Radius

`none(0), xs(2), sm(4), md(8), lg(12), xl(16), 2xl(20), 3xl(24), full(9999)`

### Typography

- **Font family:** Inter (sans), JetBrains Mono (mono)
- **Scale:** 10, 11, 12, 13, 14, 16, 18, 22, 28, 36, 48px
- **Weights:** light(300), regular(400), medium(500), semibold(600), bold(700), extrabold(800)
- **Uppercase labels:** 11px semibold, tracking: 0.1em

### Shadows

| Name | Value | Use |
|------|-------|-----|
| `sm` | `0 2px 8px rgba(0,0,0,0.25)` | Subtle lift |
| `md` | `0 4px 16px -2px rgba(0,0,0,0.35)` | Cards, dropdowns |
| `lg` | `0 8px 32px -4px rgba(0,0,0,0.45)` | Modals |
| `xl` | `0 16px 48px -8px rgba(0,0,0,0.55)` | Dialogs |
| `glow` | `0 0 24px rgba(128,245,210,0.30)` | Active/hover accent glow |
| `glow-soft` | `0 0 16px rgba(128,245,210,0.15)` | Subtle accent glow |

### Motion

| Name | Duration | Easing | Use |
|------|----------|--------|-----|
| `instant` | 50ms | default | Micro-interactions |
| `fast` | 100ms | default | Hover states |
| `normal` | 200ms | default | Transitions |
| `slow` | 300ms | ease-out | Panels opening |
| `entrance` | 400ms | spring | Elements appearing |

---

## Component Variants (Figma mapping)

### Button
- **Variant:** `primary` | `secondary` | `ghost` | `danger` | `gradient`
- **Size:** `sm` (28px) | `md` (36px) | `lg` (44px)
- **State:** `default` | `hover` | `active` | `disabled` | `loading`
- **Props:** `icon`, `iconRight`, `fullWidth`
- **Note:** Text on primary/gradient buttons uses dark color (`#09090D`) since accent is light mint

### Card
- **Variant:** `default` | `elevated` | `outlined` | `gradient` | `glass`
- **Padding:** `none` | `sm` (12px) | `md` (16px) | `lg` (24px)
- **Props:** `interactive` (hover state), `glow` (accent shadow)

### Avatar
- **Size:** `xs` (24px) | `sm` (32px) | `md` (40px) | `lg` (56px) | `xl` (72px)
- **Variant:** `image` | `initials` | `icon`
- **Ring:** `none` | `accent` | `gradient`
- **Status:** `online` | `offline` | `busy` | `away`

### Badge
- **Variant:** `default` | `accent` | `success` | `warning` | `error` | `info` | `gradient`
- **Size:** `sm` | `md`
- **Props:** `dot` (status indicator)

### Input
- **Variant:** `default` | `filled` | `ghost`
- **Size:** `sm` (28px) | `md` (36px) | `lg` (44px)
- **State:** `default` | `focus` | `error` | `disabled`
- **Props:** `label`, `hint`, `error`, `icon`, `iconRight`

### Toggle
- **Size:** `sm` (32x18) | `md` (40x22)
- **State:** `on` | `off` | `disabled`

### Slider
- **Props:** `min`, `max`, `value`, `label`, `showValue`

### IconButton
- **Variant:** `default` | `ghost` | `accent` | `glass`
- **Size:** `sm` (28px) | `md` (36px) | `lg` (44px)
- **State:** `default` | `active` | `disabled`
- **Props:** `badge` (notification count)

### SegmentedControl
- **Size:** `sm` | `md`
- **Props:** `options[]`, `fullWidth`

### ProgressBar
- **Variant:** `default` | `gradient` | `success` | `accent`
- **Size:** `sm` (4px) | `md` (6px) | `lg` (8px)
- **Props:** `label`, `showValue`, `animated`

### Chip
- **Variant:** `default` | `accent` | `gradient` | `outline`
- **State:** `default` | `selected`
- **Props:** `removable`, `icon`

### Tooltip
- **Position:** `top` | `bottom` | `left` | `right`

### ResizeHandle
- **Direction:** `horizontal` | `vertical`
- **Props:** `onResize` (delta callback), `onResizeStart`, `onResizeEnd`
- **Behavior:** Thin 5px grip with a 32×3 (or 3×32) pill indicator that highlights mint on hover. Manages cursor and user-select during drag.
- **Use:** Between panels (timeline/preview, side panels) to adjust size.

### DragHandle
- **Direction:** `horizontal` (default) | `vertical`
- **Props:** `onDragStart`
- **Appearance:** 3 dots (3px circles, `rgba(255,255,255,0.15)`) in a row or column. Cursor changes from `grab` to `grabbing` on press.
- **Use:** At the top of dockable panels (e.g., properties panel) to initiate drag-to-dock.

### DropZone
- **Props:** `visible` (boolean)
- **Appearance:** Dashed mint border (`2px dashed accent`), accent-muted background, fades in/out with 150ms transition.
- **Use:** Overlay shown during panel drag to indicate valid dock targets.

---

## Figma Integration

### Importing Variables

The `tokens/figma-variables.json` file is structured for direct import via the Figma Variables REST API or the Variables Import plugin:

```json
{
  "collections": [
    {
      "name": "Primitives",
      "modes": ["Default"],
      "variables": [
        { "name": "color/neutral/900", "type": "COLOR", "values": { "Default": "#09090D" } }
      ]
    },
    {
      "name": "Semantic",
      "modes": ["Dark", "Light"],
      "variables": [
        { "name": "bg/primary", "type": "COLOR", "values": { "Dark": "#09090D", "Light": "#F8F8FA" } }
      ]
    }
  ]
}
```

### Code Connect

The `figma/code-connect.json` maps Figma component node IDs to React component imports. After publishing components in Figma, update the `figmaNodeId` values and run `npm run tokens:figma` to sync.

### Workflow: Design ↔ Code Sync

1. **Design changes** → Update tokens JSON → Run `npm run tokens:build` → CSS vars regenerated → Components updated → Push to GitHub
2. **Code changes** → Update component → Push to GitHub → CI syncs token JSON to Figma via API → Variables auto-update in Figma
3. **Figma changes** → Export variables JSON → Replace `figma-variables.json` → Run build → Push

### GitHub Actions

The `.github/workflows/sync-tokens.yml` workflow runs on push to `main` and:
1. Validates token JSON schema
2. Builds CSS custom properties from tokens
3. Optionally syncs variables to Figma via REST API (requires `FIGMA_ACCESS_TOKEN` secret)

---

## Design Principles

1. **Dark-first:** All surfaces start from neutral-900. Light mode is a secondary theme via semantic token swaps.
2. **Borderless surfaces:** Differentiate elements via background contrast, not borders. Use `rgba(255,255,255,0.02-0.04)` fills.
3. **Accent restraint:** Mint-300 (`#80F5D2`) is the singular primary accent. Use sparingly for CTAs, active states, and AI features. Text on accent backgrounds uses dark (`#09090D`).
4. **Glow = AI:** The mint glow shadow signals AI processing or AI-generated content. Users learn to associate glow with "AI is working."
5. **Glass for overlays:** Use the glass card variant for any UI overlaying media content (video preview, timeline popups).
6. **Pill-shaped controls:** Buttons use `border-radius: 100px` for a sleek, modern feel.
7. **Motion purpose:** Spring easing for elements entering. Default easing for state changes. No decorative animation.

---

## Usage in ClipFlow AI App

### CSS Custom Properties

```css
@import '../components/tokens.css';

.my-element {
  background: var(--cf-bg-secondary);
  color: var(--cf-text-primary);
  border-radius: var(--cf-radius-md);
  padding: var(--cf-space-8);
  transition: all var(--cf-duration-normal) var(--cf-ease-default);
}
```

### React Components

```tsx
import { Button, Card, Badge, Toggle } from '../components'

<Card variant="glass" padding="md">
  <Badge variant="gradient">AI Pick</Badge>
  <h3>Smart Trim</h3>
  <Toggle label="Remove dead air" defaultChecked />
  <Button variant="primary" icon={<PlayIcon />}>Apply</Button>
</Card>
```

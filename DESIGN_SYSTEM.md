# Design System

**Aesthetic: "Sacred Darkness"**
A warm, near-black environment punctuated by candlelight gold. The UI should feel quiet, intimate, and reverent.

## Typography
- **Display (Headings)**: `Cormorant Garamond` — Centuries of religious typography baked in. Used for titles and large philosophical statements.
- **Body**: `Lato` — Clean, highly legible sans-serif for the actual confessions and UI elements.

## Color Tokens (CSS Variables namespace: `--cc-*`)
The palette is intentionally limited.

```css
:root {
  /* Backgrounds */
  --cc-bg-base: #0a0a0a;         /* The abyss. True deep background. */
  --cc-bg-surface: #121212;      /* Elevated surfaces, cards, or inputs. */
  
  /* Accents */
  --cc-accent-gold: #c9a96e;     /* Candlelight gold. The single pop of color. */
  --cc-accent-gold-dim: #8b7549; /* Muted gold for inactive states. */
  --cc-accent-error: #8b2e2e;    /* Deep, soft red for the 280 character limit warning. */
  
  /* Text */
  --cc-text-primary: #e0e0e0;    /* Soft white for main readability. */
  --cc-text-secondary: #888888;  /* Dimmed gray for timestamps and placeholders. */
  
  /* Borders */
  --cc-border-subtle: #222222;
}
```

## Component Specs

### Confession Form
- **Background**: `--cc-bg-surface`
- **Border**: 1px solid `--cc-border-subtle`, transitions to `--cc-accent-gold` on focus.
- **Text Area**: No resize handle. Font `Lato`, color `--cc-text-primary`.
- **Character Counter**: `Lato`, size `0.875rem`. Color `--cc-text-secondary`, turns to `--cc-accent-error` at exactly 280 characters.
- **Submit Button**: Minimalist. Text only, gold on hover. No harsh background fills.

### Confession Item (Feed)
- **Container**: No visible borders. Generous padding (`2rem` top/bottom).
- **Text**: `Cormorant Garamond` for the confession itself, larger size (`1.25rem`), color `--cc-accent-gold`.
- **Timestamp**: `Lato`, `0.75rem`, color `--cc-text-secondary`, positioned below the text.

## Animations
- **Soft Fade-In**: New confessions entering the feed must use a `.fade-in` animation.
  - Duration: `800ms`
  - Easing: `cubic-bezier(0.4, 0, 0.2, 1)`
  - Keyframes: `opacity: 0, transform: translateY(10px)` to `opacity: 1, transform: translateY(0)`.

## Accessibility Checklist
- [ ] Contrast ratio for all `--cc-text-*` against `--cc-bg-*` meets AA standards.
- [ ] `aria-live="polite"` on the character counter.
- [ ] Form elements fully navigable via keyboard (visible focus states using `--cc-accent-gold`).
- [ ] Screen reader only labels for the submit button if visually minimalistic.

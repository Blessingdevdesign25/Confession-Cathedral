# File Structure

This document outlines the directory layout for Confession Cathedral and the reasoning behind every folder and naming convention.

```text
src/
├── assets/                 # Static assets (fonts, icons) if any
├── components/             # UI Components
│   ├── ConfessionForm/     # The input area
│   │   ├── index.tsx
│   │   └── ConfessionForm.module.css
│   ├── ConfessionFeed/     # The list of submissions
│   │   ├── index.tsx
│   │   └── ConfessionFeed.module.css
│   ├── ConfessionItem/     # Individual confession display
│   │   ├── index.tsx
│   │   └── ConfessionItem.module.css
│   └── Layout/             # Main page layout wrapping
│       ├── index.tsx
│       └── Layout.module.css
├── hooks/                  # Pure, separated custom hooks
│   ├── useConfessions.ts   # Manages the in-memory array of confessions
│   └── useCharacterCount.ts# Tracks length and validation for the form
├── styles/                 # Global CSS architecture split by responsibility
│   ├── globals.css         # Reset, base HTML elements, and fonts
│   ├── tokens.css          # CSS Variables (--cc-*) for colors, spacing, etc.
│   └── animations.css      # Keyframes and transition utilities
├── utils/                  # Pure utility functions
│   └── validation.ts       # Logic for filtering empty/whitespace submissions
├── App.tsx                 # Root component assembling the layout and providers
├── main.tsx                # React entry point
└── vite-env.d.ts           # Vite types
```

## Reasoning

1.  **Component Co-location**: Each component has its own folder containing `index.tsx` and a CSS Module (`.module.css`). This keeps styles strictly scoped and prevents global namespace collisions while ensuring all logic and presentation for a unit are together.
2.  **CSS Split by Responsibility**: 
    - `globals.css` handles the raw HTML resets.
    - `tokens.css` is the single source of truth for the design system's variables.
    - `animations.css` centralizes complex keyframes (like the soft fade-in) so they can be reused via utility classes or referenced in modules.
3.  **Hooks Separation**: React hooks (`useConfessions`, `useCharacterCount`) are kept separate from components. They are pure logic, making them easier to test and keeping component files clean.
4.  **Utils Separation**: Functions that don't rely on React (`validation.ts`) are completely isolated.

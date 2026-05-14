# Software Engineering Principles in Confession Cathedral

This document outlines the core software engineering principles utilized in the Confession Cathedral codebase, defining each in plain language and identifying exactly where they are implemented.

## 1. Separation of Concerns (SoC)
**Definition**: Dividing a computer program into distinct sections, where each section addresses a separate concern or responsibility. This prevents the "spaghetti code" problem where UI, business logic, and styling are tangled together.

**Where it appears**:
- **Architectural Level**: The entire directory structure enforces SoC. Hooks (`src/hooks/`) handle state logic, components (`src/components/`) handle presentation, utils (`src/utils/`) handle pure functions, and styles (`src/styles/`) handle global aesthetics.
- **`src/utils/validation.ts`**: Pure validation logic is separated from the form component.
- **`src/components/ConfessionForm/index.tsx`**: The form component delegates state management to `useCharacterCount` and CSS to its specific module, focusing purely on rendering the UI and binding event handlers.

## 2. Lifting State Up
**Definition**: Moving state to the closest common ancestor of the components that need it, so they can share and synchronize data rather than managing isolated copies.

**Where it appears**:
- **`src/App.tsx` (Lines 7-8, 12-14)**:
  ```typescript
  // Line 8
  const { confessions, addConfession } = useConfessions()
  
  // Lines 12-14
  <Header />
  <ConfessionForm onSubmit={addConfession} />
  <ConfessionFeed confessions={confessions} />
  ```
  The state representing the wall of secrets (`confessions`) isn't stored in the `ConfessionForm` (which creates them) or the `ConfessionFeed` (which displays them). It is lifted up to their common parent, `App.tsx`, and passed down as props.

## 3. Controlled Components
**Definition**: In React, a controlled component is an input element (like a textarea) whose value is dictated strictly by React state, making React the "single source of truth" for what the user sees.

**Where it appears**:
- **`src/components/ConfessionForm/index.tsx` (Lines 29-35)**:
  ```typescript
  <textarea
    className={`${styles.textarea} ${isOverLimit ? styles.errorBorder : ''}`}
    placeholder="Drop your truth here..."
    value={text} // React state controls what is displayed
    onChange={(e) => setText(e.target.value)} // React state updates on keystroke
    onKeyDown={handleKeyDown}
  />
  ```
  The textarea cannot change its own content autonomously. It relies entirely on the `text` state and `setText` function provided by the `useCharacterCount` hook.

## 4. Immutability
**Definition**: The practice of never modifying existing data structures (like arrays or objects) directly. Instead, when a change is needed, a brand-new copy is created with the new data included. This prevents unpredictable bugs and makes state changes easily trackable.

**Where it appears**:
- **`src/hooks/useConfessions.ts` (Line 21)**:
  ```typescript
  setConfessions(prev => [newConfession, ...prev]);
  ```
  When adding a new confession, the `prev` array is not mutated (e.g., using `prev.push()`). Instead, the spread operator (`...prev`) is used to unpack the old items into a brand-new array, with the `newConfession` placed at the front.

## 5. Pure Functions
**Definition**: A function that always produces the exact same output given the same input, and causes no observable side effects (like modifying external variables, fetching network data, or logging to the console).

**Where it appears**:
- **`src/utils/validation.ts` (Lines 1-6)**:
  ```typescript
  export function isValidConfession(text: string, limit: number = 280): boolean {
    const trimmed = text.trim();
    if (trimmed.length === 0) return false;
    if (trimmed.length > limit) return false;
    return true;
  }
  ```
  This function does nothing but evaluate the input string and return a boolean. It does not alter the DOM or modify any external state.

## 6. Single Source of Truth
**Definition**: Structuring information models so that every data element is mastered (or edited) in only one place. Any other part of the system that needs this data references that single source, ensuring consistency.

**Where it appears**:
- **Design System Tokens (`src/styles/tokens.css` Line 6)**:
  ```css
  :root {
    --cc-accent-gold: #c9a96e;
  }
  ```
  Colors are defined exactly once. Component CSS files (like `Header.module.css` and `ConfessionForm.module.css`) reference `var(--cc-accent-gold)`. If the color needs to change, it is updated in a single place.

## 7. Custom Hooks for Logic Encapsulation
**Definition**: Extracting complex component logic into reusable functions (hooks). This abstracts the "how" from the component, allowing the component to focus on the "what" (rendering the UI).

**Where it appears**:
- **`src/hooks/useCharacterCount.ts`**: Encapsulates the math and threshold logic for the textarea. The `ConfessionForm` component doesn't need to manually calculate `limit - text.length` or determine if `text.length > limit`; it simply imports those pre-calculated values from the hook.

# Component Architecture

## Component Tree
```text
<App>
  <Layout>
    <Header /> (Title and intro text)
    <ConfessionForm />
    <ConfessionFeed>
      <ConfessionItem />
      <ConfessionItem />
    </ConfessionFeed>
  </Layout>
</App>
```

## Prop Contracts

### `<ConfessionForm />`
- **Props**: 
  - `onSubmit: (text: string) => void`
- **Internal State**: 
  - `text` (string)
  - Managed by `useCharacterCount` hook.

### `<ConfessionFeed />`
- **Props**: 
  - `confessions: Confession[]`
- **Behavior**: Renders a list of `ConfessionItem`s. Handles the empty state gracefully.

### `<ConfessionItem />`
- **Props**: 
  - `confession: Confession` (interface: `{ id: string, text: string, timestamp: number }`)

## Custom Hooks

### `useConfessions`
```typescript
// Pseudocode signature
function useConfessions() {
  const [confessions, setConfessions] = useState<Confession[]>([]);
  
  const addConfession = (text: string) => {
    if (!isValid(text)) return;
    const newConfession = { id: generateId(), text, timestamp: Date.now() };
    setConfessions(prev => [newConfession, ...prev]); // Newest first
  };
  
  return { confessions, addConfession };
}
```

### `useCharacterCount`
```typescript
// Pseudocode signature
function useCharacterCount(initialText: string = '', limit: number = 280) {
  const [text, setText] = useState(initialText);
  const isOverLimit = text.length > limit;
  const charsRemaining = limit - text.length;
  
  return { text, setText, isOverLimit, charsRemaining };
}
```

## Utility Functions
- `validation.ts > isValidConfession(text: string): boolean`
  - Trims text. Returns false if empty or all whitespace. Returns false if length > 280.

## Data Flow
1. User types in `<ConfessionForm />`. Local state updates.
2. User submits. `validation.ts` checks the string.
3. If valid, `<ConfessionForm />` calls `onSubmit(text)`.
4. The `onSubmit` handler (passed from `<App />` or `<Layout />`) calls `addConfession` from the `useConfessions` hook.
5. The global state array prepends the new confession.
6. `<ConfessionFeed />` re-renders with the new array, triggering the soft fade-in animation for the new `<ConfessionItem />`.

## What Intentionally Doesn't Exist

| Feature | Reason |
|---------|--------|
| **Database/Backend** | True anonymity means no saved data. State dies when the tab closes. |
| **User Accounts** | Names and identities break the illusion of the cathedral. |
| **Likes/Upvotes** | Confessions are meant to be released, not judged or gamified. |
| **Replies/Comments** | This is a wall to speak to the void, not a forum for debate. |
| **Edit/Delete Buttons** | Once spoken, it belongs to the cathedral. |

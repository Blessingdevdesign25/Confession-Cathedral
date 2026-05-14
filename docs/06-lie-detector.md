# Lie Detector: True or False?

**Observer**: Third-party code auditor  
**Date**: 2026-05-14  
**Objective**: Present five statements about the Confession Cathedral app. Four are true, one is false. Identify the lie, explain how it was spotted, then reveal the answer.

---

## The Statements

### Statement 1
> Confessions are persisted to localStorage so they survive page refreshes.

### Statement 2
> The character limit of 280 is enforced at both the UI level (submit button disabled when over limit) and the validation level (isValidConfession function checks length).

### Statement 3
> Each confession is assigned a unique identifier using the `crypto.randomUUID()` API.

### Statement 4
> ConfessionItem components are wrapped in React.memo to prevent re-rendering when the list updates but the item's props haven't changed.

### Statement 5
> When a new confession is submitted, it is prepended to the list, appearing at the top above older confessions.

---

## The Analysis — How I Spotted the Lie

I scanned the codebase for evidence to verify each claim.

**Statement 1** — Searched for `localStorage` and `sessionStorage` across the entire `src/` directory. Result: **No matches found.** The app uses `useState` in `useConfessions.ts` to store confessions in memory only. There is no persistence mechanism.

**Statement 2** — Verified in `ConfessionForm/index.tsx:50`: `disabled={!text.trim() || isOverLimit}`. Also verified in `validation.ts:4`: `if (trimmed.length > limit) return false;`. **Confirmed true.**

**Statement 3** — Verified in `useConfessions.ts:17`: `id: crypto.randomUUID()`. **Confirmed true.**

**Statement 4** — Verified in `ConfessionItem/index.tsx:9`: `const ConfessionItem = memo(function ConfessionItem(...)`. **Confirmed true.**

**Statement 5** — Verified in `useConfessions.ts:22`: `setConfessions(prev => [newConfession, ...prev]);`. The spread operator places the new item at the front of the array. **Confirmed true.**

---

## The Verdict

**Statement 1 is the lie.**

The app does **not** persist confessions to localStorage. All data is stored in React state (`useState`) and lives only for the duration of the browser session. Reloading the page clears the entire wall.

---

## Answer Key

| # | Statement | Verdict |
|---|-----------|---------|
| 1 | Confessions are persisted to localStorage | **FALSE** |
| 2 | 280-char limit enforced at UI + validation layers | TRUE |
| 3 | Uses crypto.randomUUID() for IDs | TRUE |
| 4 | ConfessionItem wrapped in React.memo | TRUE |
| 5 | New confessions appear at top of list | TRUE |
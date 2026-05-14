# Roadmap

## V1: The Foundation (Current)
- Single page layout with "Sacred Darkness" aesthetic.
- In-memory state management.
- Form validation (max 280 chars, no empty submissions).
- Feed rendering (newest first).
- Soft fade-in animations for new entries.

## V2: Atmosphere Enhancements
- Ambient, subtle CSS particle effects (like dust motes in candlelight).
- Sound design: A very soft, optional ambient hum or distant echo when a confession is submitted.
- Improved focus states and micro-interactions on the form.

## V3: Local Persistence (Optional)
- *Exploration*: Using `sessionStorage` (NOT `localStorage`) so that accidental page refreshes don't clear the wall immediately, but closing the browser tab still purges everything.
- Toggle for "Burn the Wall" (a manual clear button to wipe the session).

## V4: The Global Cathedral (Conceptual)
- *If* a backend is ever introduced, it will be an ephemeral WebSockets relay only. No database.
- A user posts a confession, it broadcasts to anyone currently connected, and is held in client memory. The server stores absolutely nothing.

---

## Out of Scope Permanently

The following features will **never** be built. They are permanent exclusions that define what this product is.

| Excluded Feature | Rationale |
|------------------|-----------|
| **User Accounts / Profiles** | Identity is the antithesis of the mission. |
| **Direct Messaging (DMs)** | This is a public broadcast, not a chat app. |
| **Analytics per Confession** | No view counts or tracking metrics on individual posts. |
| **Ads / Monetization** | The cathedral is a sacred space; commerce defiles it. |
| **Permanent Storage** | The ephemeral nature makes the confession safe. A database makes it a liability. |
| **Reactions / Likes** | Gamification destroys the authenticity of the confession. |

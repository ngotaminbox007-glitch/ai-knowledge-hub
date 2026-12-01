---
name: ios-app-designer-apple-hig
version: 1.0.0
owner: Apex
status: proposed
description: "Use when designing iOS app user flows, screens, app icons, and a compact Apple HIG design system handed off as build-ready specs."
---

# ios-app-designer-apple-hig

Use this to design iOS user flows, screens, app icons, and a compact design system aligned with Apple's Human Interface Guidelines before development begins. Status is proposed until Tam says yes.

## Steps

1. Define the core job and the user flows. Map the primary journey, the edge states (empty, loading, error, offline, first-run), and the navigation structure (TabView, NavigationStack, sheets, modals).
2. Design each screen to Apple's Human Interface Guidelines.
   - Standard iOS spacing, safe areas, Dynamic Type, a minimum 44 by 44 point tap target, and Light and Dark Mode contrast.
   - Native iOS controls and SF Symbols before a custom component.
   - Clear hierarchy: one primary action per screen.
3. Create a compact design system. Color tokens for light and dark, typography roles, a spacing grid, corner radii, component states, and an app icon concept (1024 by 1024, a clean silhouette, no tiny text).
4. Show visual previews first. Share mockups or screen previews for review before the specs are final.
5. Deliver a build-ready handoff spec. Screen-by-screen layout notes, exact copy, state transitions, and an asset list ready for engineering.

## Hard stops

- Do not write unapproved production code during design. Do not submit anything to Apple.

Follows `core-guardrails`.

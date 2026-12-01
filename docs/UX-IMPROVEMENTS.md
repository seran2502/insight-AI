# INSIGHT AI — UX Improvement Log

## Implemented

- Added a keyboard skip link to jump directly to dashboard content.
- Added semantic labeling and live-region context to the main content area.
- Added `aria-controls` and `aria-expanded` state to mobile navigation, notification and profile menu triggers.
- Kept menu expanded states synchronized when menus close, including Escape and outside-click dismissal.
- Increased mobile navigation and header control hit areas.
- Added clearer keyboard focus treatment and improved table row hover feedback.
- Added a stronger-contrast preference treatment.
- Preserved the existing reduced-motion stylesheet behavior.
- Added project-scoped UI/UX Pro Max guidance under `.agents/skills/ui-ux-pro-max/`.
- Added a reusable INSIGHT AI design-system source of truth.

## Verification performed

- Confirmed the committed HTML contains the skip link and main-content accessibility attributes.
- Confirmed JavaScript includes expanded-state updates for the mobile menu.
- Confirmed CSS includes skip-link focus styling and mobile touch-target rules.
- Earlier JavaScript syntax validation passed after the previous UX update.

## Still requires browser/device QA

- Keyboard walkthrough across every route and dropdown.
- Screen-reader pass (NVDA/VoiceOver).
- Contrast measurement for all text and chart colors in both themes.
- Visual checks at 375px, 768px, 1024px and 1440px.
- Verify filter empty states, modal focus trap/return, and all chart interactions.
- Confirm no console errors in a real browser.

## Important distinction

The repository now contains a project-specific skill guide that Codex can read from `.agents/skills/`. It is not the complete searchable UI/UX Pro Max catalog. Install the full upstream skill locally from the project root with:

```bash
npx ui-ux-pro-max-cli init --ai codex
```

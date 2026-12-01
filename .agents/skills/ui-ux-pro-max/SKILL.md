---
name: ui-ux-pro-max
description: "Use for UI/UX design, dashboard reviews, accessibility, responsive layouts, visual systems, interactions, charts and frontend implementation."
---

# UI/UX Pro Max — INSIGHT AI project skill

This repository includes a project-scoped UI/UX Pro Max skill entry for Codex-compatible agents. It is tailored to INSIGHT AI, a responsive analytics SaaS dashboard built with HTML, CSS, vanilla JavaScript, Chart.js and Lucide.

## Required workflow

1. Read `design-system/insight-ai/MASTER.md` before changing UI.
2. Inspect the existing implementation and preserve working features and the no-build vanilla stack.
3. For each change, identify the user problem, the screen/state affected, the desired outcome and how it will be verified.
4. Prioritize in this order: accessibility; navigation and interaction; responsive layout; information hierarchy; data visualization; visual polish.
5. Implement the smallest coherent change. Reuse existing CSS variables, components, icons and patterns instead of introducing competing styles.
6. Verify light and dark themes, keyboard-only navigation, focus visibility, reduced motion, 375px mobile, tablet and desktop widths.
7. Do not claim a test passed unless it was actually run. Record any unverified browser behavior as a follow-up.

## INSIGHT AI design principles

- Calm, premium, data-first SaaS interface; avoid decorative gradients and excessive glass effects.
- Keep the dashboard's primary job obvious: understand business performance and identify what needs attention.
- Use clear page titles, concise supporting text, one dominant action per page and predictable navigation.
- Keep metric labels understandable; pair values with time context and meaningful comparisons.
- Charts need readable labels, legends, useful tooltips and a text/table alternative where practical.
- Tables need clear column hierarchy, visible status text, search/filter feedback and useful empty states.
- Forms need persistent labels, inline validation, retained input on error and clear success/failure feedback.
- All icon-only controls need accessible names. Expose expanded/pressed/selected state where relevant.
- Target at least 44×44 CSS px for touch controls where practical; never rely on hover alone.
- Preserve visible focus, logical tab order, Escape dismissal and focus return for dialogs/menus.
- Respect `prefers-reduced-motion`; avoid layout-shifting animation.
- Mobile must not introduce accidental horizontal scrolling. Prioritize content and controls for narrow viewports.
- Do not present fictional sample metrics as live customer data or imply a real AI model/payment integration.

## Review checklist

### Accessibility
- [ ] Semantic landmarks and heading hierarchy
- [ ] Keyboard access to every interactive control
- [ ] Visible focus indicators and skip link
- [ ] Labels and accessible names for inputs and icon controls
- [ ] Status communicated with text/icon, not color alone
- [ ] Text contrast checked in light and dark themes
- [ ] Focus managed for route changes, menus and dialogs
- [ ] Reduced-motion preference respected

### UX and content
- [ ] Navigation labels are clear and active location is obvious
- [ ] Primary actions are visually distinct
- [ ] Search/filter states and no-results states are understandable
- [ ] Loading, empty, error and success feedback are present
- [ ] Destructive actions are separated and confirmed
- [ ] Charts explain units, time range and key takeaway
- [ ] Data tables remain usable on narrow screens

### Responsive and quality
- [ ] 375px, 768px, 1024px and 1440px layouts reviewed
- [ ] No unintended horizontal overflow
- [ ] Touch targets and spacing are comfortable
- [ ] Both themes reviewed independently
- [ ] Existing dashboard features still work
- [ ] JavaScript syntax and available automated checks run

## Full upstream skill

This project file is a compact, project-specific skill guide, not a vendored copy of the complete searchable Pro Max catalog. For the full official skill, datasets, scripts and latest installation instructions, see:

https://github.com/nextlevelbuilder/ui-ux-pro-max-skill

Official CLI package: `ui-ux-pro-max-cli` (command: `uipro`). From the project root, install for Codex with:

```bash
npx ui-ux-pro-max-cli init --ai codex
```

The CLI installs the full skill into the local working environment; committing this project-scoped guide makes the INSIGHT AI design rules available with the repository.

## Attribution

UI/UX Pro Max is maintained by NextLevelBuilder. This project-specific guide is independently tailored for INSIGHT AI and does not reproduce the complete upstream catalog. Refer to the upstream repository for its license and current terms.

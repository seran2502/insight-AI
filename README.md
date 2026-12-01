# INSIGHT AI — SaaS Analytics Dashboard

A responsive, Apple-inspired analytics dashboard concept built with HTML5, CSS3 and vanilla JavaScript. Created as a UI/UX and frontend portfolio project.

> **Demo project:** All names, metrics, transactions, customers and business insights in this application are fictional sample data. The interface does not connect to a real analytics provider, payment processor or AI model.

## Features

- Responsive dashboard shell with sidebar and mobile navigation
- Dashboard overview with KPI cards and Chart.js visualisations
- Analytics page with session, page-view and device charts
- AI Insights page with illustrative recommendations
- Customer directory with search and status filtering
- Transaction table with search and status filtering
- CSV exports for dashboard, customers, transactions and reports
- Notifications and team pages
- Settings sections with local theme and preference controls
- Light and dark themes
- Demo login and registration forms with front-end validation
- Toast feedback, dropdown menus, date-range selector and loading states
- Keyboard shortcut: `Ctrl/Cmd + K` focuses global search

## Tech stack

- HTML5
- CSS3 (custom properties and responsive media queries)
- Vanilla JavaScript (ES6+)
- [Chart.js](https://www.chartjs.org/)
- [Lucide](https://lucide.dev/)
- [Google Fonts — Inter](https://fonts.google.com/specimen/Inter)

No React, build step, package manager or backend is required.

## Run locally

1. Clone or download this repository.
2. Open `index.html` in a modern browser.

For a local development server, you can use the VS Code Live Server extension or run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Demo access

Open the Login page and enter any valid email address and a password containing at least six characters. Registration also works as a front-end demonstration.

**Security note:** This is not production authentication. Do not enter real passwords or sensitive information. Credentials are not sent to a server or saved.

## Data and privacy

All analytics are hard-coded sample data. The theme and selected date-range preference are stored in browser localStorage. CSV exports are generated locally in the browser. No payment details are collected.

## Deployment

The project can be deployed as a static site on Vercel:

1. Import this GitHub repository into Vercel.
2. Select the project root as the Root Directory.
3. Keep Framework Preset as **Other**.
4. Leave Build Command and Output Directory empty.
5. Deploy.

The root `index.html` is the entry point.

## Project structure

```text
insight-AI/
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── images/
│   │   └── .gitkeep
│   └── icons/
│       └── .gitkeep
├── README.md
└── .gitignore
```

## UX standards and project skill

The repository includes a Codex-compatible, project-scoped UI/UX Pro Max guide at `.agents/skills/ui-ux-pro-max/SKILL.md`, plus the INSIGHT AI design-system source of truth at `design-system/insight-ai/MASTER.md`.

For the full searchable upstream skill catalog, run from the project root:

```bash
npx ui-ux-pro-max-cli init --ai codex
```

See [UX improvement log](docs/UX-IMPROVEMENTS.md) for implemented updates and remaining browser QA.

## Portfolio note

Suggested case-study framing: **INSIGHT AI — Designing a clearer way to understand business performance.**

This project demonstrates dashboard information architecture, data visualisation, responsive layouts, interaction design and front-end implementation.

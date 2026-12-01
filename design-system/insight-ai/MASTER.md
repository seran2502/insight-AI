# INSIGHT AI — Design System

**Product:** AI-assisted SaaS analytics dashboard  
**Platform:** Responsive web application  
**Audience:** Founders, operators, product managers and analysts who need to understand business performance quickly  
**Implementation:** HTML5, CSS3, vanilla JavaScript, Chart.js, Lucide

## Product experience goal

Help users answer three questions quickly:
1. How is the business performing?
2. What changed during the selected period?
3. What should I investigate or do next?

## Visual direction

- **Style:** restrained, modern SaaS; clean surfaces, subtle borders, limited elevation.
- **Personality:** confident, clear, analytical and approachable.
- **Density:** medium-dense desktop dashboard; simplified, vertically stacked mobile layout.
- **Avoid:** decorative gradients, excessive shadows, tiny labels, overuse of badges, chart decoration that competes with data.

## Design tokens

Use the existing CSS custom properties in `style.css` as the source of truth. Extend those tokens rather than adding isolated color values.

- **Typography:** Inter; strong page titles, readable body copy, compact but legible data labels.
- **Spacing:** consistent 4/8px rhythm; use larger gaps to separate page sections.
- **Surfaces:** neutral background, white/light cards, subtle border; dark theme uses distinct surface and text tokens.
- **Status:** always pair status color with a visible text label.
- **Motion:** short, purposeful transitions; no motion essential to understanding content; honor reduced motion.
- **Icons:** Lucide only, consistent stroke and sizing.

## Information architecture

- **Dashboard:** key KPIs, revenue/user trends, traffic mix, recent transactions, activity and concise insights.
- **Analytics:** deeper trends and breakdowns.
- **AI Insights:** recommendations with evidence/context and clear next steps; label all current data as demo content.
- **Customers:** searchable directory with status filters and customer details.
- **Transactions:** searchable/filterable records and CSV export.
- **Reports:** report summaries and export actions.
- **Notifications:** recent events, read/unread state.
- **Team:** workspace members and roles.
- **Settings:** grouped workspace, appearance and preference controls.
- **Login/Register:** clearly marked demo authentication; never imply secure server-side accounts.

## Interaction rules

- Navigation must work by keyboard and pointer; active route is clearly visible.
- Search and filters update results immediately and preserve entered values while the user remains on the page.
- Every async-looking action shows a busy state and a completion/failure message.
- Dropdowns close on Escape and outside click; their trigger exposes `aria-expanded`.
- Mobile navigation has a clear close route and returns focus to its trigger.
- Dialogs have a visible close control, Escape behavior and sensible focus handling.
- Empty search results explain how to recover (clear query/change filter).
- CSV actions state what was exported and use predictable filenames.

## Data visualization rules

- Revenue/time trend: line chart.
- Category/share: donut only for a small number of categories.
- Comparisons: bar chart.
- Always communicate period, units, legend and meaningful summary.
- Never rely on color alone; provide labels and accessible summaries.
- Keep chart axes readable at mobile widths and avoid misleading scales.

## Responsive behavior

- **≤600px:** one-column content, compact header, stacked toolbars, scrollable table region only where necessary, comfortable tap targets.
- **601–850px:** mobile drawer navigation; charts stack.
- **851–1150px:** compact sidebar and two-column dashboard grids where they fit.
- **>1150px:** full dashboard layout with sidebar and balanced content width.

## Accessibility acceptance criteria

- Semantic landmarks, one primary page heading and logical heading order.
- Skip link and visible keyboard focus.
- Accessible labels for icon-only controls; expanded state for menus.
- Form labels and inline validation; errors are announced.
- Contrast checked independently for light and dark themes.
- Reduced-motion support.
- No essential information communicated by color alone.
- No horizontal page overflow at 375px.

## Scope and trust

All current names, figures, transactions and insights are fictional demo data. Do not imply real-time analytics, AI inference, payments or authentication unless a real backend is added.

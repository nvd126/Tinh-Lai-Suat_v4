# VIX SOFT UI — MASTER THEME v1.0

Reusable design instructions for GPT and Antigravity. Apply to new or existing websites, independently of the technology stack.

## Usage

- GPT: upload this Markdown file with your project requirements or source code. Ask GPT to read and follow the entire file.
- Antigravity: place this file in the project root or `design-system/VIX-SOFT-UI.md`. Explicitly reference it in the agent prompt. If using workspace rules, add an instruction to read this file before frontend work.
- New project prompt: `Build the requested website using VIX-SOFT-UI.md as the global design system. Implement all requested functionality.`
- Existing project prompt: `Read VIX-SOFT-UI.md and migrate the existing presentation layer to this theme. Preserve all existing functionality, data and integrations. Follow the migration and QA rules.`

## 1. Role and objective

Act as a senior UI/UX designer, design system architect and frontend engineer. Design, build or restyle the website using premium modern Neumorphism (Soft UI), minimalism and contemporary SaaS aesthetics. Make the interface clean, calm, tactile, lightweight and consistent across pages and components. Adapt layout to the actual website rather than forcing a dashboard onto every page.

## 2. Visual language

- Muted monochromatic sage-gray surfaces, generous whitespace, clean hierarchy.
- Soft raised and recessed surfaces using dual-direction diffused shadows: light from upper left, dark shadow lower right.
- Floating navigation, modular layouts, subtle rounding and restrained decoration.
- Avoid excessive gradients, glassmorphism, exaggerated shadows and unnecessary visual noise.
- Do not use shadows alone to communicate interaction or state.

## 3. Global design tokens

Centralize tokens using CSS custom properties or the existing framework's theme system.

```css
:root {
  --bg: #E6EBE8;
  --surface: #E6EBE8;
  --surface-alt: #DCE3DF;
  --surface-light: #F5F7F5;
  --primary: #29454A;
  --primary-hover: #203A3E;
  --text-primary: #263A32;
  --text-secondary: #52665B;
  --text-muted: #63756B;
  --success: #34785B;
  --warning: #946819;
  --danger: #B44949;
  --info: #426D91;
  --shadow-light: #FFFFFF;
  --shadow-dark: #BBC5BF;
  --shadow-raised: 6px 6px 14px var(--shadow-dark), -6px -6px 14px var(--shadow-light);
  --shadow-soft: 3px 3px 8px var(--shadow-dark), -3px -3px 8px var(--shadow-light);
  --shadow-inset: inset 3px 3px 7px var(--shadow-dark), inset -3px -3px 7px var(--shadow-light);
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 18px;
  --radius-xl: 24px;
  --radius-full: 999px;
  --font-family: 'Inter', system-ui, sans-serif;
  --transition: 180ms ease;
}
[data-theme="dark"] {
  --bg: #292F34;
  --surface: #292F34;
  --surface-alt: #22282C;
  --surface-light: #394349;
  --primary: #456F72;
  --primary-hover: #365C60;
  --text-primary: #E3EBE8;
  --text-secondary: #B2C1BA;
  --text-muted: #A8B8B0;
  --shadow-light: #383F45;
  --shadow-dark: #1B2024;
  --success: #8BD5B0;
  --warning: #F2CC80;
  --danger: #FFA5A5;
  --info: #A6CFF5;
}
```

Verify contrast for actual foreground/background combinations; adjust tokens if needed. Semantic colors communicate meaningful states only. Dark mode is optional unless requested; never simply invert light colors.

## 4. Typography and layout

- Inter or Manrope with Vietnamese character support and system fallback.
- Page headings 24–32px / 600–700; section headings 18–22px / 600; body 14–16px; secondary 12–14px.
- Use tabular numbers for financial data and comfortable line height.
- Use an 8px spacing grid, consistent alignment and modular layouts.
- Desktop: floating sidebar and flexible content where appropriate. Tablet: collapsible sidebar. Mobile: drawer or bottom navigation, adaptive cards and no page-level horizontal overflow.

## 5. Components

- Navigation: rounded floating shell, outline icons (Lucide or existing library), clear active state, accessible tooltips when collapsed.
- Cards: matching base surface, restrained raised shadows, 12–18px radius, comfortable padding.
- Buttons: dark teal primary with contrasting text; raised secondary; inset pressed state; visible hover, focus, loading and disabled states.
- Inputs/search: inset shadows, visible labels, accessible focus outlines, validation messages.
- Tables: minimal separators, readable rows, hover and selected states, existing search/filter/sort/pagination functionality, responsive overflow inside the table container.
- Charts: muted coordinated colors, readable axes, labels, legends and tooltips; no unnecessary 3D effects.
- Apply consistently to dropdowns, selects, checkboxes, radio buttons, switches, tabs, modals, notifications, tooltips, date pickers, progress bars, authentication, empty/loading/error states.

## 6. Interaction and accessibility

Use 150–250ms transitions, gentle elevation on hover, inset pressed states. Avoid excessive scaling or bouncing. Respect prefers-reduced-motion. Support keyboard navigation, visible focus, semantic HTML and accessible names. Target WCAG 2.2 AA; test contrast and interactive states rather than assuming compliance.

## 7. Technical implementation

Detect the existing stack and reuse its architecture (React, Next.js, Vue, Angular, Svelte, Laravel, WordPress or HTML/CSS). Centralize tokens, create reusable components, avoid duplicate styles and unnecessary dependencies. Keep performance and accessibility in mind. Separate theme from business logic. When source access exists, implement rather than merely describe; otherwise provide clearly identified code and integration instructions.

## 8. Existing website migration — mandatory

1. Inspect project structure, global styles, layouts, components and current functionality.
2. Identify conflicts and propose a migration plan. Create a non-destructive backup or Git checkpoint where available; do not overwrite unrelated user changes.
3. Preserve APIs, databases, authentication, routes, permissions, integrations, content, data and business logic. Do not remove features or introduce mock production data.
4. Change only presentation unless explicitly authorized. Reuse existing components; avoid unnecessary rewrites.
5. Apply incrementally, starting with tokens and shared layouts. Keep a rollback path. Report compatibility issues before risky changes.
6. Validate existing functionality after migration. Do not deploy or modify production data without authorization.

## 9. QA and handoff

Check desktop/tablet/mobile layouts, contrast, keyboard accessibility, forms, interactions, overflow, visual consistency, console errors and functional regressions. Run available build, lint and tests. Distinguish verified results from untested assumptions. Report files created/modified, theme architecture, components updated, customization instructions, enable/disable or rollback steps, and unresolved issues.

## 10. Optional palette presets

| Preset | Base | Primary | Dark shadow |
|---|---|---|---|
| Soft Sage (default) | #E6EBE8 | #29454A | #BBC5BF |
| Banking Blue | #E5EAF2 | #284C81 | #AEBBD0 |
| Luxury Gold | #F0EBE3 | #957443 | #C7BCAA |
| Dark Graphite | #292F34 | #456F72 | #1B2024 |

When changing palette, coordinate all semantic tokens and recheck contrast. Preserve spacing, typography, component behavior and shadow direction.

Design system name: VIX SOFT UI v1.0. Inspired by the reference screenshot; not the original author's source code. This file is a reusable specification, not a tested frontend library.

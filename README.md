# Nexa Manufacturing landing page

Single-page, mobile-first React landing page for Nexa Manufacturing Unit India with a React-controlled registration-interest form.

## Requirements

- Node.js 22.12 or newer
- npm

Dependencies: React 19.2.0, React DOM 19.2.0, Vite 7.2.2 (pinned in `package-lock.json`).

## Commands

```
npm ci
npm run dev
npm run build
npm run preview
```

Build output goes to `dist/`. Deploy with build command `npm run build` and publish directory `dist`.

## Structure

```
src/
  App.jsx
  main.jsx
  global.css                 design tokens, base styles, shared button/eyebrow styles
  data/pageContent.json      page copy
  data/formFields.json       form field definitions
  lib/validation.js          validation rules
  components/
    Header, Hero, Capabilities, Approach, RegistrationForm, Footer (each with a CSS Module)
public/assets/               SVG logo, hero illustration and icons
```

## Styling and responsiveness

CSS Modules with shared custom properties for the palette. Layouts use Grid and Flexbox inside a fluid 1120px container with 20px gutters. Single column below 760px, three-column cards and steps from 760px, two-column hero and registration area from 900px. The header menu collapses below 768px with a keyboard-operable toggle (`aria-expanded`, `aria-controls`). SVGs carry intrinsic width and height to avoid layout shift.

## Registration form

All four fields are controlled by React state and start as empty strings. Submission is guarded by a handler that calls `preventDefault`; the form has `noValidate` so the rules in `src/lib/validation.js` are the single source of validation.

- Full name: 2–60 characters after trimming
- Business email: trimmed, single `@`, non-empty local part, dotted domain without empty labels or whitespace
- Company: 2–80 characters after trimming
- Area of interest: must be one of the three listed options

Invalid submissions show inline errors linked with `aria-describedby`, set `aria-invalid`, focus the first invalid field and announce a summary in a live region. After a failed attempt, edits re-check the edited field. Any edit after success removes the success message. Clear form resets values, errors and status without reloading.

Values stay in component state only. Nothing is logged, sent, stored or placed in the URL. Without JavaScript, a message is shown instead of the form.

## Assets

Logo, illustration and icons are the original SVGs supplied for this project.

# Newsletter sign-up form with success message

## Table of contents

- [Overview](#overview)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
- [Author](#author)

## Overview

### Screenshot

![Project Screenshot](./newsletter_sigh-up_form_with_success_message_1.png)
![Project Screenshot](./newsletter_sigh-up_form_with_success_message_2.png)

### Links

- Solution URL: [Solution URL](https://github.com/kisu-seo/newsletter_sigh-up_form_with_success_message)
- Live Site URL: [Live URL](https://kisu-seo.github.io/newsletter_sigh-up_form_with_success_message/)

## My process

### Built with

- **Semantic HTML5 Markup** — Used `<main>`, `<section>`, `<form>`, `<label>`, `<input>`, `<button>`, and `<picture>` elements to structure the page semantically. Two independent views (signup form / success message) are each wrapped in their own landmark elements (`#signup-section`, `#success-wrapper`), logically separating concerns in the DOM.

- **CSS Custom Properties (Design Tokens)** — All design values are registered in `:root` as a single source of truth. Variables cover colors (`--color-blue-800`, `--color-red`), typography presets (`--font-size-preset-1` at 56px, `--font-size-preset-1-mobile` at 40px, `--font-size-preset-2` at 16px), an 8px-based spacing scale (`--spacing-100` through `--spacing-900`), and UI tokens (`--card-border-radius`, `--input-border-radius`, `--btn-border-radius`, `--transition-speed`).

- **BEM Naming Convention** — Applied Block-Element-Modifier naming throughout. Class names such as `.signup-card__body`, `.signup-card__list-item`, `.form-group__header`, `.form-group__error`, `.success-card__title`, and `.btn--primary` clearly express parent component, element role, and state, maximizing readability and maintainability.

- **Mobile-First Responsive Design (2 Breakpoints)** — Base styles target mobile (< 768px). Two `@media (min-width: …)` breakpoints progressively enhance the layout: **768px** transitions the card from full-screen to a centered rounded card, and the success wrapper into a white card container. **1024px** switches the signup card to a two-column Flexbox row layout with a text column on the left and an image column on the right.

- **CSS Flexbox** — The primary layout mechanism throughout the project. The `.signup-card` uses `flex-direction: column-reverse` on mobile to visually reorder image above content without changing HTML source order. At 1024px, it switches to `flex-direction: row` with `justify-content: space-between` to push content and image to opposite ends of the card.

- **Responsive Images via `<picture>`** — A `<picture>` element with two `<source>` tags serves three different SVG illustrations based on screen width: `illustration-sign-up-mobile.svg` (default), `illustration-sign-up-tablet.svg` (≥ 768px), and `illustration-sign-up-desktop.svg` (≥ 1024px). This avoids loading unnecessarily large assets on smaller screens.

- **View Switching via HTML `hidden` Attribute** — Instead of toggling CSS classes, the two views are shown and hidden by adding and removing the native HTML `hidden` attribute (mapped to `display: none !important` via a utility rule). This keeps the JS free of CSS-specific knowledge and ensures the hidden state is also conveyed to assistive technologies.

- **Client-Side Form Validation (Vanilla JS)** — The `submit` event's default browser behavior is suppressed via `event.preventDefault()`. Two sequential checks are performed: (1) empty value guard, (2) regex format check (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`). On failure, `showError()` applies the `.is-error` class and sets `aria-invalid="true"`. On success, `clearError()` resets state and `showSuccessView()` performs the view transition.

- **Modular JavaScript Architecture** — Logic is decomposed into single-responsibility functions: `isValidEmail()` for validation, `showError()` / `clearError()` for error UI state, `showSuccessView()` for the form → success transition, and `resetToFormView()` for the success → form transition. Event handlers are kept slim by delegating to these named functions.

- **JSDoc Documentation** — All functions are annotated with JSDoc-standard block comments specifying `@description`, `@param` types, and `@returns`. This enables IDE IntelliSense and serves as inline API documentation for future maintainers.

- **ARIA Accessibility** — Form accessibility is implemented with `aria-live="assertive"` and `role="alert"` on the error message span (enables immediate screen reader announcement on error injection), `aria-describedby` linking the input to its error message container, `aria-required="true"` on the email input, and `aria-invalid="true"` set dynamically on validation failure. Decorative images use `aria-hidden="true"`. The success section uses `aria-live="polite"` to announce the view change after current speech completes.

- **Desktop-Only Hover States** — The button's gradient hover effect (`:hover`, `:focus-visible`) is defined exclusively inside the `@media (min-width: 1024px)` block. On touch-based mobile and tablet devices, no persistent hover styles are applied, preventing the "sticky hover" issue common on touchscreens.

- **Local Roboto Font via `@font-face`** — The Roboto typeface (Regular 400 and Bold 700) is loaded from local `.ttf` files using `@font-face`, eliminating external network requests to Google Fonts. `font-display: swap` is specified to prevent invisible text during font loading.

## Author

- Website - [Kisu Seo](https://github.com/kisu-seo)
- Frontend Mentor - [@kisu-seo](https://www.frontendmentor.io/profile/kisu-seo)

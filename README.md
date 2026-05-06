# vue-todo

Simple todo-list app: a collection of articles, each containing a checklist of actions. Articles and their items persist to `localStorage` and can be reset to the bundled defaults at any time.

## Stack

- **Vue 3** + **TypeScript** + **Vite**
- **Pinia** for state
- **Vuetify 4** + **MDI** for UI
- **ESLint** (flat config) — single quotes, spaces inside braces, no semicolons, 2-space indent

## Project layout

```
src/
  components/
    ArticleCard.vue       — accordion panel: header + add-todo input + todo list
    ConfirmDialog.vue     — generic yes/no modal (delete, restore)
    StatisticsBlock.vue   — reactive Articles / Actions / Completed counters
    TextInputDialog.vue   — generic single-field modal (create / edit)
    TodoItem.vue          — checkbox + text + edit/delete
  interface/
    index.ts              — IArticleItem, ITodoItem, IStatistics, ...
  plugins/
    vuetify.ts            — Vuetify + MDI icon set bootstrap
  store/
    articles.ts           — Pinia store, localStorage sync, statistics
    defaultData.ts        — DEFAULT_ARTICLES seed
  App.vue                 — page layout, header, action buttons, dialogs
  main.ts                 — app entry; registers Pinia and Vuetify
  style.css               — minimal global resets
```

All SFCs follow the order `<template>` → `<script setup>` → `<style>`.

## Data model

Source of truth lives in `src/interface/index.ts`:

- `ITodoItem { id, text, done }`
- `IArticleItem { id, title, list: TodoList }`
- `Articles = IArticleItem[]`
- `IStatistics { totalArticles, totalItems, totalDone, donePercent }`

The store keeps `articles` in a `ref` and writes to `localStorage` (`vue-todo:articles`) on every deep change. On first load — or when the stored value is missing/invalid — it seeds from `DEFAULT_ARTICLES`. `restoreDefaults()` reseeds on demand. `statistics` is a `computed` derived from `articles`, so the stats block updates automatically.

## Commands

```bash
npm install        # install deps
npm run dev        # Vite dev server
npm run build      # vue-tsc -b && vite build (type-check + production build)
npm run preview    # preview the production build
npm run lint       # ESLint over .js / .ts / .vue
npm run lint:fix   # autofix
```

`npm run build` will fail on type errors; `tsconfig.app.json` enables `noUnusedLocals` and `noUnusedParameters`, so dead identifiers break the build.

## Editor setup

`.vscode/settings.json` enables `source.fixAll.eslint` on save, so ESLint runs (and autofixes) every time you save a `.js`/`.ts`/`.vue` file. Recommended extension: **Vue.volar** (see `.vscode/extensions.json`).

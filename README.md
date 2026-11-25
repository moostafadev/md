# MD

A localized Next.js application built with the App Router.

## Getting Started

```bash
npm install
npm run dev
```

Run `npm run lint` to lint the project and `npm run build` to create a production
build.

## Blog trend research

The admin page at `/admin/blog/ideas` runs trend research on demand. To trigger
the same job from an external scheduler, set a private `CRON_SECRET` and send a
`GET` or `POST` request to `/api/cron/blog-trends` with
`Authorization: Bearer <CRON_SECRET>`. No automatic schedule is enabled.

Trend discovery uses Gemini Google Search grounding and public web results; it
does not read private social feeds or bypass platform access restrictions.

## Project Structure

```text
src/
  app/                 Next.js routes, layouts, and global styles
  components/
    custom/            App-specific reusable UI components
    motion/            Shared components used across features
  features/            Feature-specific pages and logic
    about/
    home/
    theme/
  shared/
    i18n/              Locale configuration, navigation, and translations
    styles/            Global design tokens and stylesheets
    fonts.ts           Shared font configuration
public/                Static assets
```

Keep route files in `app/` focused on routing concerns. Put feature-specific
UI and behavior in `features/`, and place components shared by multiple
features in `components/`. Use `components/custom/` for reusable app-specific
UI. Shared infrastructure such as localization, styles, and fonts belongs in
`shared/`.

Component folders use `Main.tsx` for their component, `types.ts` for its
types, and `index.ts` for exports. Parent folders that only group child
folders do not need those files. Add `components/`, `context/`, `libs/`, or
`styles/` within a feature when needed. Shared utility modules and Next.js
route folders keep their own natural entry points and required conventions.

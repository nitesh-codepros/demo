# StreamVault — Project Conventions

## Stack
- Next.js 16 + React 19 + TypeScript
- Tailwind CSS v4 (using `@theme inline` in globals.css)
- No external UI libraries

## File Structure
```
src/
  app/
    globals.css        # Design tokens, global styles
    layout.tsx         # Root layout (fonts, metadata)
    page.tsx           # Landing page
    api/plans/route.ts # Plans REST endpoint
    checkout/page.tsx  # Checkout form (client component)
  components/          # Reusable components
  types/               # TypeScript interfaces
```

## Design Tokens
- Colors: `--color-gold`, `--color-charcoal`, `--color-noir`, `--color-silver`
- Fonts: Playfair Display (display), DM Sans (body)
- Use CSS custom properties defined in globals.css via `@theme inline`

## Naming
- Components: PascalCase files, default exports
- Types: PascalCase interfaces in `src/types/index.ts`
- API routes: lowercase directories

## Conventions
- Server Components by default; only use `"use client"` when needed
- Validate required form fields client-side before submit
- Use `Response.json()` in route handlers

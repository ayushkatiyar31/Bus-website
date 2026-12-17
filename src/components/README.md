# Components

Place shared, product-agnostic components here. Reusable shadcn-style primitives live in `ui/`; feature-specific compositions belong under `src/features/<feature>/components`.

## UI conventions

- Export each primitive and its prop type from its own lowercase file, for example `ui/button.tsx`.
- Build class variants with `class-variance-authority` and merge consumer classes with `cn` from `@/lib/utils`.
- Use semantic design tokens (`primary`, `muted`, `border`, `ring`) instead of hard-coded palette values in components.
- Keep interactive state and behavior accessible; use native elements or focused Radix primitives where they add value.

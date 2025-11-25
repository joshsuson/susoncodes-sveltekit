# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Context

This SvelteKit project is being migrated from a TanStack Start project located at `~/development/susoncodes-tanstack`. When implementing features, refer to the TanStack project for reference implementations, patterns, and configuration.

<!-- BACKLOG.MD MCP GUIDELINES START -->

<CRITICAL_INSTRUCTION>

## BACKLOG WORKFLOW INSTRUCTIONS

This project uses Backlog.md MCP for all task and project management activities.

**CRITICAL GUIDANCE**

- If your client supports MCP resources, read `backlog://workflow/overview` to understand when and how to use Backlog for this project.
- If your client only supports tools or the above request fails, call `backlog.get_workflow_overview()` tool to load the tool-oriented overview (it lists the matching guide tools).

- **First time working here?** Read the overview resource IMMEDIATELY to learn the workflow
- **Already familiar?** You should have the overview cached ("## Backlog.md Overview (MCP)")
- **When to read it**: BEFORE creating tasks, or when you're unsure whether to track work

These guides cover:
- Decision framework for when to create tasks
- Search-first workflow to avoid duplicates
- Links to detailed guides for task creation, execution, and completion
- MCP tools reference

You MUST read the overview resource to understand the complete workflow. The information is NOT summarized here.

</CRITICAL_INSTRUCTION>

<!-- BACKLOG.MD MCP GUIDELINES END -->

## Development Commands

**Development server:**
```bash
npm run dev
npm run dev -- --open  # Opens browser automatically
```

**Type checking:**
```bash
npm run check            # Run once
npm run check:watch      # Watch mode
```

**Linting and formatting:**
```bash
npm run lint            # Check formatting and lint
npm run format          # Auto-format code
```

**Build and preview:**
```bash
npm run build           # Production build
npm run preview         # Preview production build
```

## Technology Stack

- **Framework:** SvelteKit 2.x with Svelte 5 (using runes API)
- **Styling:** Tailwind CSS 4.x with Typography plugin
- **TypeScript:** Strict mode enabled
- **Build:** Vite 7.x
- **Adapter:** adapter-auto (detects deployment environment)

## Project Architecture

This is a standard SvelteKit project with the following structure:

**Routes and layouts:**
- Routes are file-based in `src/routes/`
- Root layout at `src/routes/+layout.svelte` imports global CSS and sets favicon
- Uses Svelte 5 runes syntax (`$props()` instead of `export let`)

**Styling:**
- Global styles in `src/app.css` using Tailwind's `@import` syntax
- Tailwind configured via Vite plugin (no separate config file needed)
- Typography plugin available for prose content

**TypeScript configuration:**
- Extends SvelteKit's generated tsconfig (`extends "./.svelte-kit/tsconfig.json"`)
- Strict mode enabled with `checkJs` for JavaScript files
- Path aliases handled automatically by SvelteKit (`$lib` → `src/lib`)

**Linting:**
- ESLint with TypeScript and Svelte plugins
- Configured to use project's svelte.config.js for parser options
- Prettier integration for formatting
- `no-undef` rule disabled (TypeScript handles this)

## Important Notes

- This project uses Svelte 5 with the new runes API (`$props()`, `$state()`, etc.)
- Always run `npm run check` before committing to catch TypeScript errors
- The adapter-auto will select the appropriate deployment adapter automatically

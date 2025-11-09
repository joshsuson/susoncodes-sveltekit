---
id: task-009
title: Create homepage with Sanity data fetching
status: Done
assignee: []
created_date: '2025-11-07 03:20'
updated_date: '2025-11-09 19:22'
labels:
  - routing
  - data-fetching
dependencies: []
priority: medium
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Build the homepage route with server-side data loading:
- Create/update src/routes/+page.svelte with homepage UI
- Create src/routes/+page.server.ts with load() function
- Fetch homepage data using Sanity client + homePageQuery
- Use generated Sanity types for type safety
- Port UI from TanStack _layout/index.tsx
<!-- SECTION:DESCRIPTION:END -->

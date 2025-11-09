---
id: task-011
title: Create projects listing page with Sanity data
status: Done
assignee: []
created_date: '2025-11-07 03:20'
updated_date: '2025-11-09 19:38'
labels:
  - routing
  - data-fetching
  - projects
dependencies: []
priority: medium
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Build the /projects route with projects from Sanity:
- Create src/routes/projects/+page.svelte with projects listing UI
- Create src/routes/projects/+page.server.ts with load() function
- Fetch projects using allProjectsQuery
- Use Card component for project display
- Add proper TypeScript types from Sanity
<!-- SECTION:DESCRIPTION:END -->

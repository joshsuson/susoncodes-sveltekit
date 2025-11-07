---
id: task-002
title: Copy Sanity configuration and schemas from TanStack project
status: In Progress
assignee: []
created_date: '2025-11-07 03:20'
updated_date: '2025-11-07 03:30'
labels:
  - sanity
  - configuration
dependencies: []
priority: high
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Copy Sanity-related files from ~/development/susoncodes-tanstack:
- Copy sanity.config.ts → src/lib/sanity/config.ts (adjust exports)
- Copy sanity-typegen.json to root
- Copy all schemas from src/sanity/schemas/ to src/lib/sanity/schemas/
- Copy GROQ queries from src/sanity/sanity.queries.ts to src/lib/sanity/queries.ts
- Add sanity:typegen script to package.json
<!-- SECTION:DESCRIPTION:END -->

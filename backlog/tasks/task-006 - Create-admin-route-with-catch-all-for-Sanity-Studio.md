---
id: task-006
title: Create admin route with catch-all for Sanity Studio
status: Done
assignee: []
created_date: '2025-11-07 03:20'
updated_date: '2025-11-09 15:17'
labels:
  - sanity
  - routing
dependencies: []
priority: high
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Set up the /admin route to host Sanity Studio:
- Create src/routes/admin/[...catchall]/+page.svelte
- Import Sanity config and SanityStudio component
- Render Studio with catch-all routing
- Verify Studio is accessible at /admin
<!-- SECTION:DESCRIPTION:END -->

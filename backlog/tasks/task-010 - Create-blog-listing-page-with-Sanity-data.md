---
id: task-010
title: Create blog listing page with Sanity data
status: Done
assignee: []
created_date: '2025-11-07 03:20'
updated_date: '2025-11-09 19:26'
labels:
  - routing
  - data-fetching
  - blog
dependencies: []
priority: medium
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Build the /blog route with blog posts from Sanity:
- Create src/routes/blog/+page.svelte with blog listing UI
- Create src/routes/blog/+page.server.ts with load() function
- Fetch blog posts using allBlogPostsQuery
- Use Card component for blog post display
- Add proper TypeScript types from Sanity
<!-- SECTION:DESCRIPTION:END -->

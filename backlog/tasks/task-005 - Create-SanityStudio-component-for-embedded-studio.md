---
id: task-005
title: Create SanityStudio component for embedded studio
status: Done
assignee: []
created_date: '2025-11-07 03:20'
updated_date: '2025-11-09 15:10'
labels:
  - sanity
  - components
dependencies: []
priority: high
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Build the Svelte component to embed Sanity Studio:
- Create src/lib/components/SanityStudio.svelte
- Use renderStudio() from Sanity package
- Mount in onMount() lifecycle
- Add required meta tags (viewport, robots, referrer)
- Add full-height styling for studio container
- Accept config as prop
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Created src/lib/components/SanityStudio.svelte
- [ ] #2 Used renderStudio() from Sanity package (not React Studio component)
- [ ] #3 Mounted in onMount() lifecycle
- [ ] #4 Added required meta tags (viewport, robots, referrer)
- [ ] #5 Added full-height styling for studio container
- [ ] #6 Accepts config as prop
- [ ] #7 Type check passes with no errors
- [ ] #8 No React dependencies required

- [ ] #9 Created /admin/[...path] route that renders the SanityStudio component
- [ ] #10 Admin route properly imports and uses the Sanity config
<!-- AC:END -->

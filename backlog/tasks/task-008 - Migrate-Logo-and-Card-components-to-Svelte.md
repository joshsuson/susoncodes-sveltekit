---
id: task-008
title: Migrate Logo and Card components to Svelte
status: Done
assignee: []
created_date: '2025-11-07 03:20'
updated_date: '2025-11-09 19:06'
labels:
  - components
  - migration
dependencies: []
priority: medium
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Convert shared components from React to Svelte:
- Create src/lib/components/Logo.svelte (port SVG from Logo.tsx)
- Create src/lib/components/Card.svelte (port from Card.tsx)
- Convert React props to Svelte $props()
- Replace lucide-react with lucide-svelte icons
- Maintain WebTUI styling and attributes
<!-- SECTION:DESCRIPTION:END -->

---
id: task-014
title: Set up Sanity TypeGen for automatic type generation
status: In Progress
assignee: []
created_date: '2025-11-09 15:19'
updated_date: '2025-11-09 17:32'
labels:
  - sanity
  - typescript
  - typegen
dependencies: []
priority: high
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Configure Sanity TypeGen to automatically generate TypeScript types from schema and GROQ queries:

1. Install required dependencies (groq package for defineQuery)
2. Create sanity-typegen.json configuration file matching TanStack project structure
3. Extract schema to src/lib/sanity/schema.json
4. Set up GROQ queries file (src/lib/sanity/sanity.queries.ts) using defineQuery
5. Generate initial types to src/lib/sanity/sanity.types.ts
6. Update package.json with typegen scripts (extract and generate commands)
7. Configure tsconfig to include generated types
8. Test type generation with existing queries

Reference: https://www.sanity.io/docs/apis-and-sdks/sanity-typegen
Based on TanStack project structure at ~/development/susoncodes-tanstack
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 sanity-typegen.json configuration file created with correct paths
- [ ] #2 schema.json extracted to src/lib/sanity/schema.json
- [ ] #3 sanity.queries.ts created with defineQuery examples
- [ ] #4 sanity.types.ts generated successfully
- [ ] #5 Package.json includes typegen:extract and typegen:generate scripts
- [ ] #6 Type inference works automatically with client.fetch()
- [ ] #7 No TypeScript errors after running typegen
<!-- AC:END -->

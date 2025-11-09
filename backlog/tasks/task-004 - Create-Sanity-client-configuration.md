---
id: task-004
title: Create Sanity client configuration
status: Done
assignee: []
created_date: '2025-11-07 03:20'
updated_date: '2025-11-09 14:20'
labels:
  - sanity
  - configuration
dependencies: []
priority: high
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Set up Sanity client for data fetching:
- Create src/lib/sanity/client.ts with client configuration
- Configure with project ID (7flkyi0m) and dataset (production)
- Create .env file with PUBLIC_SANITY_PROJECT_ID and PUBLIC_SANITY_DATASET
- Enable CDN for production queries
- Set API version to 2025-05-31
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Created src/lib/sanity/client.ts with Sanity client configuration
- [ ] #2 Configured with project ID (7flkyi0m) and dataset (production)
- [ ] #3 Updated .env file with PUBLIC_SANITY_PROJECT_ID and PUBLIC_SANITY_DATASET
- [ ] #4 Enabled CDN for production queries (useCdn: true)
- [ ] #5 Set API version to 2025-05-31
- [ ] #6 Type check passes with no errors
<!-- AC:END -->

---
name: Feature Request
about: Create a new feature task
title: '[FEATURE] '
labels: 'enhancement'
assignees: ''
---

## Feature Description
Brief description of what needs to be built

## Acceptance Criteria
- [ ] Criterion 1
- [ ] Criterion 2

## Files to Modify
- `src/path/to/file.jsx`

## API Endpoints (if needed)

GET /api/endpoint
## Resources
- Mock data: `src/mocks/mockData.js`
- Design reference: Link to screenshot

📋 Create GitHub Issues (Copy-paste these)
Issue #1: Job Cards Management
Title: [FEATURE] Implement Job Cards CRUD Operations

Description:
Complete the job cards management feature with create, read, update functionality.

Acceptance Criteria:
- [ ] Create new job card with all fields validated
- [ ] Update job status with dropdown (Assigned → In Progress → Completed)
- [ ] Show loading states during API calls
- [ ] Display error messages in toast notifications
- [ ] Filter jobs by status (All/Assigned/Completed)

Files to Modify:
- `src/pages/Dashboard.jsx` (handleCreateJobCard function)
- `src/components/dashboard/JobStatusDropdown.jsx` (create new)
- `src/components/dashboard/FilterBar.jsx` (create new)

Mock Data Available:
- `src/mocks/jobcards.mock.js`

Branch: feature/job-cards-crud
Assignee: @teammate1


Issue #2: Inventory Management
text

Title: [FEATURE] Build Inventory Management Page

Description:
Create inventory page to manage phone brands, models, and spare parts.

Acceptance Criteria:
- [ ] Display all brands with their models
- [ ] Add new brand with models (modal form)
- [ ] Edit existing brand/models
- [ ] Delete brand with confirmation dialog
- [ ] Add/Edit spare parts with stock tracking
- [ ] Show low stock warning (stock < 5)

Files to Create:
- `src/pages/Inventory.jsx`
- `src/components/inventory/BrandsList.jsx`
- `src/components/inventory/PartsList.jsx`
- `src/components/inventory/AddBrandModal.jsx`
- `src/components/inventory/AddPartModal.jsx`

Mock Data Available:
- `src/mocks/brands.mock.js`
- `src/mocks/parts.mock.js`

Branch: feature/inventory-page
Assignee: @teammate2


Issue #3: Mechanics & Reports
Title: [FEATURE] Mechanics Management & Dashboard Reports

Description:
Build mechanics page and add analytics to dashboard.

Acceptance Criteria:
- [ ] List all mechanics with job count stats
- [ ] Add new mechanic (form with validation)
- [ ] View mechanic's assigned jobs
- [ ] Dashboard charts: Jobs by status, Monthly trends
- [ ] Export data to CSV

Files to Create:
- `src/pages/Mechanics.jsx`
- `src/components/mechanics/MechanicCard.jsx`
- `src/components/mechanics/AddMechanicModal.jsx`
- `src/components/dashboard/StatsChart.jsx`

Mock Data Available:
- `src/mocks/mechanics.mock.js`

Branch: feature/mechanics-reports
Assignee: @teammate3



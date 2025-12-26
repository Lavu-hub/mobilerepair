# Mobile Repair Shop - Development Tasks

## 🎨 UI Components (DONE ✅)
All UI components are ready. Focus only on business logic.

---

## 👤 Team Member 1: Job Cards Feature

### Tasks:
1. **Create Job Card Logic** (`Dashboard.jsx` - `handleCreateJobCard`)
   - [ ] Validate all required fields before submission
   - [ ] Show loading state during API call
   - [ ] Handle success: Add new card to list and clear form
   - [ ] Handle error: Display user-friendly message

2. **Update Job Status** (New file: `src/hooks/useJobStatus.js`)
   - [ ] Create custom hook for status updates
   - [ ] API call: `PUT /api/jobcards/:id/status`
   - [ ] Update local state after success
   - [ ] Show success/error toast notification

3. **Assign Mechanic to Job** (New file: `src/hooks/useAssignMechanic.js`)
   - [ ] Fetch list of available mechanics
   - [ ] Create dropdown to select mechanic
   - [ ] API call: `PUT /api/jobcards/:id/assign`
   - [ ] Update UI after assignment

### Files to Work In:
- `src/pages/Dashboard.jsx` (lines 50-85)
- `src/hooks/useJobStatus.js` (create new)
- `src/hooks/useAssignMechanic.js` (create new)
- `src/components/dashboard/JobDetailsModal.jsx` (create new)

### API Endpoints:

POST /api/jobcards - Create job card
PUT /api/jobcards/:id/status - Update status
GET /api/jobcards/:id - Get single job
DELETE /api/jobcards/:id - Delete job


---

## 📦 Team Member 2: Inventory Management

### Tasks:
1. **Phone Brands Management** (New page: `src/pages/Inventory.jsx`)
   - [ ] Display list of brands with models
   - [ ] Add new brand with models
   - [ ] Edit existing brand/models
   - [ ] Delete brand (with confirmation)

2. **Spare Parts Management**
   - [ ] List all parts with filters (brand, model, type)
   - [ ] Add new part with validation
   - [ ] Update part price/stock
   - [ ] Low stock alerts (stock < 5)
   - [ ] Search functionality

3. **Parts Usage Tracking**
   - [ ] Link parts to job cards
   - [ ] Auto-deduct stock when part is used
   - [ ] Show part usage history

### Files to Work In:
- `src/pages/Inventory.jsx` (line 20 onwards - replace TODO)
- `src/hooks/useInventory.js` (create new)
- `src/components/inventory/BrandsList.jsx` (create new)
- `src/components/inventory/PartsList.jsx` (create new)
- `src/components/inventory/AddPartModal.jsx` (create new)

### API Endpoints:

GET /api/parts/all-parts
POST /api/parts/add-part
PUT /api/parts/update/:id
DELETE /api/parts/delete/:id


---

## 👨‍🔧 Team Member 3: Mechanics & Billing

### Tasks:
1. **Mechanics Management** (New page: `src/pages/Technicians.jsx`)
   - [ ] List all mechanics with stats
   - [ ] Add new mechanic (register account)
   - [ ] View mechanic's job history
   - [ ] Mark mechanic as active/inactive

2. **Billing System** (New page: `src/pages/Billing.jsx`)
   - [ ] Generate invoice for completed job
   - [ ] Calculate: Parts cost + Labor charges + Tax
   - [ ] Print invoice (PDF generation)
   - [ ] Payment status tracking (Paid/Pending/Partial)
   - [ ] Payment history

3. **Reports & Analytics**
   - [ ] Daily/weekly/monthly revenue
   - [ ] Top performing mechanics
   - [ ] Most repaired phone models
   - [ ] Parts consumption report

### Files to Work In:
- `src/pages/Technicians.jsx` (line 15 onwards - replace TODO)
- `src/pages/Billing.jsx` (line 15 onwards - replace TODO)
- `src/hooks/useMechanics.js` (create new)
- `src/hooks/useBilling.js` (create new)
- `src/components/billing/InvoiceGenerator.jsx` (create new)
- `src/utils/pdfGenerator.js` (create new)

### API Endpoints:
GET /api/auth/mechanics - List mechanics
POST /api/auth/register - Add new mechanic
PUT /api/auth/:id/status - Activate/deactivate

POST /api/billing/invoice - Generate invoice
GET /api/billing/history - Payment history
PUT /api/billing/:id/payment - Update payment status




---

## 📚 Resources & Guidelines

### Code Style:
- Use `asyncHandler` for all API calls
- Throw `ApiError` for validation errors
- Return `ApiResponse` for success responses
- Add comments explaining logic (not UI)

### State Management:
- Use `useState` for local UI state
- Create custom hooks for reusable logic
- Lift state up only when needed

### Example Custom Hook:

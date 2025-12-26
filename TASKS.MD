# Development Tasks

## 🎯 Team Member 1: Dashboard Job Cards

### Task 1.1: Fetch Job Cards
**File:** `src/pages/Dashboard.jsx`

**Requirements:**
- Use `useState` to store job cards array
- Use `useEffect` to fetch data when component mounts
- Use mock data from `src/mocks/jobcards.mock.js`
- Show loading state while fetching
- Handle errors if fetch fails

**Steps:**
1. Import `mockJobCardsResponse` from mock file
2. Create state: `const [jobcards, setJobcards] = useState([])`
3. Create `fetchJobcards()` function inside useEffect
4. Simulate API delay with `setTimeout` (500ms)
5. Set jobcards with mock data

**Hints:**
// Example useEffect structure
useEffect(() => {
const fetchData = async () => {
setLoading(true);
// Simulate API call
await new Promise(resolve => setTimeout(resolve, 500));
// Set your data here
setLoading(false);
};
fetchData();
}, []);

---

### Task 1.2: Calculate Dashboard Stats
**File:** `src/pages/Dashboard.jsx`

**Requirements:**
- Calculate total job cards
- Calculate assigned jobs (status === "Assigned")
- Calculate completed jobs (status === "Completed")
- Update whenever jobcards array changes

**Steps:**
1. Use `useMemo` or calculate directly in component
2. Filter jobcards array by status
3. Pass totals to `AdminDashboard` component

**Example:**
const totals = {
total: jobcards.length,
assigned: jobcards.filter(j => j.status === "Assigned").length,
completed: jobcards.filter(j => j.status === "Completed").length,
};


---

### Task 1.3: Create Job Card Form
**File:** `src/pages/Dashboard.jsx`

**Requirements:**
- Handle form submission
- Validate all required fields
- Add new job to the list
- Clear form after successful creation
- Show loading state on submit button

**Steps:**
1. Create form state object with all fields
2. Create `handleCreateJobCard` function
3. Validate required fields (show error if missing)
4. Generate new job object with unique ID
5. Add to jobcards array
6. Reset form

**Form fields:**
const [form, setForm] = useState({
customerName: "",
phoneNumber: "",
alternateNumber: "",
phoneBrand: "",
phoneModel: "",
problemDescription: "",
});

---

## 📦 Team Member 2: Inventory Management

### Task 2.1: Display Brands List
**File:** `src/pages/Inventory.jsx`

**Requirements:**
- Fetch brands from mock data
- Display as cards or table
- Show brand name and models count
- Allow expand/collapse to see all models

**Mock Data:** `src/mocks/brands.mock.js`

**UI Structure:**

┌─────────────────────────┐
│ SAMSUNG │
│ 4 models │
│ ▼ Galaxy S23, S22... │
└─────────────────────────┘


---

### Task 2.2: Add New Brand Form
**File:** `src/pages/Inventory.jsx`

**Requirements:**
- Create modal or inline form
- Input: brand name (required)
- Input: models (comma-separated or add one by one)
- Validate: brand name must be uppercase
- Add to brands list after submission

**Bonus:** Create a reusable `Modal` component

---

### Task 2.3: Parts Management
**File:** `src/pages/Inventory.jsx`

**Requirements:**
- Display all parts in a table
- Show: Brand, Model, Part Name, Type, Price, Stock
- Highlight low stock (stock < 5) in red/orange
- Add filter by brand/model
- Create form to add new part

**Mock Data:** `src/mocks/parts.mock.js`

---

## 👨‍🔧 Team Member 3: Mechanics & Analytics

### Task 3.1: Mechanics List
**File:** `src/pages/Mechanics.jsx`

**Requirements:**
- Fetch mechanics from mock data
- Display as cards with stats
- Show: Name, Email, Assigned Jobs, Completed Jobs
- Sort by completed jobs (highest first)

**Card Design:**

┌───────────────────────┐
│ 👤 Amit Singh │
│ amit@repair.com │
│ │
│ Assigned: 8 │
│ Completed: 45 ✓ │
└───────────────────────┘

---

### Task 3.2: Add New Mechanic
**File:** `src/pages/Mechanics.jsx`

**Requirements:**
- Create form with: Name, Email, Phone
- Validate email format
- Set role to "mechanic" automatically
- Initialize assigned/completed jobs to 0
- Add to mechanics list

---

### Task 3.3: Dashboard Analytics (BONUS)
**File:** `src/components/dashboard/StatsChart.jsx`

**Requirements:**
- Create bar chart showing jobs by status
- Use a chart library (recharts or chart.js)
- Show data from jobcards

**Install:**

npm install recharts


---

## 🎓 Learning Resources

### React Hooks You'll Use:
- `useState` - Managing component state
- `useEffect` - Fetching data, side effects
- `useMemo` - Optimizing calculations
- Custom hooks - Reusable logic

### Array Methods:
- `.filter()` - Filter items by condition
- `.map()` - Transform array items
- `.find()` - Find single item
- `.reduce()` - Calculate totals

### Example Custom Hook:
// src/hooks/useJobCards.js
import { useState, useEffect } from "react";
import { mockJobCardsResponse } from "../mocks/jobcards.mock";

export function useJobCards() {
const [jobcards, setJobcards] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
// Simulate API call
setTimeout(() => {
setJobcards(mockJobCardsResponse.data);
setLoading(false);
}, 500);
}, []);

return { jobcards, loading };
}


---

## ✅ Acceptance Criteria

### Task is complete when:
- [ ] Code runs without errors
- [ ] UI matches design (responsive)
- [ ] All requirements implemented
- [ ] Code is commented
- [ ] No console errors
- [ ] Loading states work
- [ ] Error handling works

### Code Quality:
- Use meaningful variable names
- Add comments for complex logic
- Keep functions small (< 30 lines)
- Extract reusable components
- Handle edge cases (empty data, errors)

---

## 🚀 Getting Started

1. Read your task requirements
2. Check the mock data structure
3. Plan your component structure
4. Start coding!
5. Test thoroughly
6. Commit and push

**Remember:** Google is your friend! Learn by doing! 💪

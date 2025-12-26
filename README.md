## Mobile Repair Dashboard

A React + Vite single-page application for managing a mobile repair shop.

The app includes screens for:
- Login
- Dashboard
- Technicians
- Inventory / Spare Parts
- Billing

Built with:
- React 19
- React Router DOM
- Tailwind CSS
- Vite

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Project Structure (target)

- `src/`
  - `pages/` – route-level pages (Dashboard, Login, Technicians, Inventory, Billing)
  - `components/`
    - `layout/` – shared layout components (Header, Footer, Sidenav)
    - `common/` – reusable UI pieces (cards, tables, etc.)
  - `assets/` – static assets
  - `App.jsx` – root component with routing
  - `main.jsx` – React entry point

## Scripts

- `npm run dev` – start dev server
- `npm run build` – build for production
- `npm run preview` – preview production build
- `npm run lint` – run ESLint

## Next Steps

- Hook up real authentication instead of hard-coded credentials
- Connect to a backend for technicians, inventory, customers, and billing data
- Add role-based access control and audit logging

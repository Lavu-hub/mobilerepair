import React from "react";
import Sidenav from "../components/layout/Sidenav";

/**
 * Inventory Page
 * 
 * TODO: Team Member 2
 * 1. Create state for brands and parts
 * 2. Fetch brands: GET /api/phones/all-brands
 * 3. Fetch parts: GET /api/parts/all-parts
 * 4. Display brands list with expandable models
 * 5. Display parts table with filters
 * 6. Add form to create new brand
 * 7. Add form to create new part
 * 8. Highlight low stock (stock < 5) in red/orange
 * 
 * HINTS:
 * - Brand object: { brand: "SAMSUNG", models: ["Galaxy S23", ...] }
 * - Part object: { brand, model, partName, type, price, stock }
 * - POST /api/phones/add-brand to add new brand
 * - POST /api/parts/add-part to add new part
 */
export default function Inventory() {
  // TODO: Add your state here

  // TODO: Fetch brands and parts on mount

  // TODO: Handle add brand

  // TODO: Handle add part

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidenav />
      <main className="flex-1 overflow-auto p-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Inventory</h1>
        <p className="text-slate-600 mb-8">
          Manage phone brands, models, and spare parts.
        </p>

        {/* TODO: Build your UI here */}
        <div className="space-y-6">
          {/* Brands section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              Phone Brands & Models
            </h2>
            <p className="text-slate-500">
              📱 Display brands list here with expandable models
            </p>
          </div>

          {/* Parts section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              Spare Parts
            </h2>
            <p className="text-slate-500">
              🔧 Display parts table here with stock alerts
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

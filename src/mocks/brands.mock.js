/**
 * Mock phone brands data
 */

export const mockBrands = [
  {
    _id: "mock-brand-001",
    brand: "SAMSUNG",
    models: ["Galaxy S23", "Galaxy S22", "Galaxy A54", "Galaxy Z Fold 5"],
    createdAt: "2025-12-01T10:00:00.000Z",
    updatedAt: "2025-12-01T10:00:00.000Z",
  },
  {
    _id: "mock-brand-002",
    brand: "APPLE",
    models: ["iPhone 15 Pro", "iPhone 14 Pro", "iPhone 13", "iPhone SE"],
    createdAt: "2025-12-01T10:00:00.000Z",
    updatedAt: "2025-12-01T10:00:00.000Z",
  },
  {
    _id: "mock-brand-003",
    brand: "ONEPLUS",
    models: ["OnePlus 12", "OnePlus 11", "OnePlus Nord 3"],
    createdAt: "2025-12-01T10:00:00.000Z",
    updatedAt: "2025-12-01T10:00:00.000Z",
  },
];

export const mockBrandsResponse = {
  statusCode: 200,
  data: mockBrands,
  message: "Brands retrieved successfully",
  success: true,
};

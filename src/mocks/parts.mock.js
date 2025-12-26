/**
 * Mock spare parts data
 */

export const mockParts = [
  {
    _id: "mock-part-001",
    brand: "SAMSUNG",
    model: "Galaxy S23",
    partName: "Display",
    type: "original",
    price: 12000,
    stock: 5,
    createdAt: "2025-12-01T10:00:00.000Z",
    updatedAt: "2025-12-15T14:30:00.000Z",
  },
  {
    _id: "mock-part-002",
    brand: "SAMSUNG",
    model: "Galaxy S23",
    partName: "Battery",
    type: "original",
    price: 2500,
    stock: 15,
    createdAt: "2025-12-01T10:00:00.000Z",
    updatedAt: "2025-12-01T10:00:00.000Z",
  },
  {
    _id: "mock-part-003",
    brand: "APPLE",
    model: "iPhone 14 Pro",
    partName: "Display",
    type: "original",
    price: 28000,
    stock: 3, // Low stock!
    createdAt: "2025-12-01T10:00:00.000Z",
    updatedAt: "2025-12-20T11:00:00.000Z",
  },
  {
    _id: "mock-part-004",
    brand: "ONEPLUS",
    model: "OnePlus 11",
    partName: "Speaker",
    type: "copy",
    price: 800,
    stock: 20,
    createdAt: "2025-12-01T10:00:00.000Z",
    updatedAt: "2025-12-01T10:00:00.000Z",
  },
];

export const mockPartsResponse = {
  statusCode: 200,
  data: mockParts,
  message: "Parts retrieved successfully",
  success: true,
};

// Helper: Get low stock parts
export const getLowStockParts = () => {
  return mockParts.filter((part) => part.stock < 5);
};

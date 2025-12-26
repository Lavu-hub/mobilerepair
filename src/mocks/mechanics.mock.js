/**
 * Mock mechanics data
 */

export const mockMechanics = [
  {
    _id: "mock-mech-001",
    name: "Amit Singh",
    email: "amit@repair.com",
    phone: "9876543210",
    role: "mechanic",
    assignedJobs: 8,
    completedJobs: 45,
    createdAt: "2025-11-01T10:00:00.000Z",
    updatedAt: "2025-12-25T10:00:00.000Z",
  },
  {
    _id: "mock-mech-002",
    name: "Vikram Patel",
    email: "vikram@repair.com",
    phone: "9123456789",
    role: "mechanic",
    assignedJobs: 5,
    completedJobs: 32,
    createdAt: "2025-11-15T10:00:00.000Z",
    updatedAt: "2025-12-25T10:00:00.000Z",
  },
  {
    _id: "mock-mech-003",
    name: "Rajesh Kumar",
    email: "rajesh@repair.com",
    phone: "9988776655",
    role: "mechanic",
    assignedJobs: 3,
    completedJobs: 28,
    createdAt: "2025-12-01T10:00:00.000Z",
    updatedAt: "2025-12-25T10:00:00.000Z",
  },
];

export const mockMechanicsResponse = {
  statusCode: 200,
  data: mockMechanics,
  message: "Mechanics retrieved successfully",
  success: true,
};

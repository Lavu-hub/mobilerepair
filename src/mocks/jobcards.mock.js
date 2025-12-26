/**
 * Mock job cards data for development
 * Use this until backend API is ready
 */

export const mockJobCards = [
  {
    _id: "mock-job-001",
    customerName: "Rahul Kumar",
    phoneNumber: "9876543210",
    alternateNumber: "9876543211",
    phoneBrand: "Samsung",
    phoneModel: "Galaxy S23",
    problemDescription: "Screen broken, battery drain issue",
    assignedMechanic: "mock-mech-001",
    assignedMechanicName: "Amit Singh",
    requiredParts: [
      {
        partId: "mock-part-001",
        name: "Display",
        qty: 1,
        price: 12000,
      },
    ],
    status: "Assigned",
    createdAt: "2025-12-20T10:30:00.000Z",
    updatedAt: "2025-12-20T10:30:00.000Z",
  },
  {
    _id: "mock-job-002",
    customerName: "Priya Sharma",
    phoneNumber: "9123456789",
    alternateNumber: "",
    phoneBrand: "Apple",
    phoneModel: "iPhone 14 Pro",
    problemDescription: "Camera not working, charging port loose",
    assignedMechanic: "mock-mech-002",
    assignedMechanicName: "Vikram Patel",
    requiredParts: [],
    status: "In Progress",
    createdAt: "2025-12-21T14:20:00.000Z",
    updatedAt: "2025-12-22T09:15:00.000Z",
  },
  {
    _id: "mock-job-003",
    customerName: "Anil Verma",
    phoneNumber: "9988776655",
    alternateNumber: "9988776656",
    phoneBrand: "OnePlus",
    phoneModel: "OnePlus 11",
    problemDescription: "Speaker not working",
    assignedMechanic: "mock-mech-001",
    assignedMechanicName: "Amit Singh",
    requiredParts: [
      {
        partId: "mock-part-002",
        name: "Speaker",
        qty: 1,
        price: 800,
      },
    ],
    status: "Completed",
    createdAt: "2025-12-18T08:00:00.000Z",
    updatedAt: "2025-12-19T16:30:00.000Z",
  },
];

// Mock API response format (matches backend)
export const mockJobCardsResponse = {
  statusCode: 200,
  data: mockJobCards,
  message: "Job cards retrieved successfully",
  success: true,
};

// Helper: Get jobs by status
export const getJobsByStatus = (status) => {
  return mockJobCards.filter((job) => job.status === status);
};

// Helper: Get job by ID
export const getJobById = (id) => {
  return mockJobCards.find((job) => job._id === id);
};

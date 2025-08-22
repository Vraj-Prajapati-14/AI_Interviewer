// Global test setup
require('dotenv').config({ path: '.env.test' });

// Mock environment variables
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-jwt-secret';
process.env.DB_NAME = 'ai_interviewer_test';

// Global test utilities
global.testUtils = {
  // Mock user data
  mockUser: {
    id: '550e8400-e29b-41d4-a716-446655440000',
    email: 'test@example.com',
    firstName: 'Test',
    lastName: 'User',
    role: 'user'
  },
  
  // Mock admin user data
  mockAdmin: {
    id: '550e8400-e29b-41d4-a716-446655440001',
    email: 'admin@example.com',
    firstName: 'Admin',
    lastName: 'User',
    role: 'admin'
  },
  
  // Mock interview data
  mockInterview: {
    id: '550e8400-e29b-41d4-a716-446655440002',
    title: 'Test Interview',
    description: 'Test interview description',
    status: 'scheduled',
    type: 'text',
    duration: 60
  },
  
  // Mock question data
  mockQuestion: {
    id: '550e8400-e29b-41d4-a716-446655440003',
    title: 'Test Question',
    content: 'What is your experience with JavaScript?',
    type: 'text',
    category: 'Technical',
    difficulty: 'medium'
  }
};

// Mock console methods in test environment
if (process.env.NODE_ENV === 'test') {
  global.console = {
    ...console,
    // Suppress console.log in tests unless explicitly needed
    log: jest.fn(),
    debug: jest.fn(),
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn()
  };
}

// Global test hooks
beforeAll(async () => {
  // Global setup before all tests
});

afterAll(async () => {
  // Global cleanup after all tests
});

beforeEach(() => {
  // Setup before each test
  jest.clearAllMocks();
});

afterEach(() => {
  // Cleanup after each test
});

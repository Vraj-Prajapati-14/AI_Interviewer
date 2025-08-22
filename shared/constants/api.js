// ===========================================
// API Constants - Shared between Client and Server
// ===========================================

// API Base URLs
export const API_BASE_URL = process.env.API_URL || 'http://localhost:5000/api';
export const CLIENT_BASE_URL = process.env.CLIENT_URL || 'http://localhost:3000';

// API Endpoints
export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    VERIFY_EMAIL: '/auth/verify-email',
    GOOGLE_OAUTH: '/auth/google',
    GITHUB_OAUTH: '/auth/github',
    TWO_FACTOR: '/auth/2fa',
  },

  // Users
  USERS: {
    PROFILE: '/users/profile',
    UPDATE_PROFILE: '/users/profile',
    CHANGE_PASSWORD: '/users/change-password',
    UPLOAD_AVATAR: '/users/avatar',
    DELETE_ACCOUNT: '/users/account',
    PREFERENCES: '/users/preferences',
  },

  // Interviews
  INTERVIEWS: {
    LIST: '/interviews',
    CREATE: '/interviews',
    GET: '/interviews/:id',
    UPDATE: '/interviews/:id',
    DELETE: '/interviews/:id',
    START: '/interviews/:id/start',
    JOIN: '/interviews/:id/join',
    SUBMIT: '/interviews/:id/submit',
    RESULTS: '/interviews/:id/results',
    ANALYTICS: '/interviews/:id/analytics',
    RECORDING: '/interviews/:id/recording',
  },

  // Questions
  QUESTIONS: {
    LIST: '/questions',
    CREATE: '/questions',
    GET: '/questions/:id',
    UPDATE: '/questions/:id',
    DELETE: '/questions/:id',
    BULK_CREATE: '/questions/bulk',
    BULK_UPDATE: '/questions/bulk',
    BULK_DELETE: '/questions/bulk',
    IMPORT: '/questions/import',
    EXPORT: '/questions/export',
    VALIDATE: '/questions/validate',
  },

  // Question Banks
  QUESTION_BANKS: {
    LIST: '/question-banks',
    CREATE: '/question-banks',
    GET: '/question-banks/:id',
    UPDATE: '/question-banks/:id',
    DELETE: '/question-banks/:id',
    SHARE: '/question-banks/:id/share',
    CLONE: '/question-banks/:id/clone',
    ANALYTICS: '/question-banks/:id/analytics',
    QUESTIONS: '/question-banks/:id/questions',
  },

  // Categories
  CATEGORIES: {
    LIST: '/categories',
    CREATE: '/categories',
    GET: '/categories/:id',
    UPDATE: '/categories/:id',
    DELETE: '/categories/:id',
    TREE: '/categories/tree',
    QUESTIONS: '/categories/:id/questions',
  },

  // AI Generator
  AI_GENERATOR: {
    GENERATE: '/ai/generate',
    PROMPTS: '/ai/prompts',
    TEMPLATES: '/ai/templates',
    HISTORY: '/ai/history',
    VALIDATE: '/ai/validate',
    ANALYZE: '/ai/analyze',
  },

  // Reports
  REPORTS: {
    LIST: '/reports',
    CREATE: '/reports',
    GET: '/reports/:id',
    UPDATE: '/reports/:id',
    DELETE: '/reports/:id',
    EXPORT: '/reports/:id/export',
    SHARE: '/reports/:id/share',
    ANALYTICS: '/reports/analytics',
  },

  // Subscriptions
  SUBSCRIPTIONS: {
    PLANS: '/subscriptions/plans',
    CURRENT: '/subscriptions/current',
    UPGRADE: '/subscriptions/upgrade',
    CANCEL: '/subscriptions/cancel',
    BILLING: '/subscriptions/billing',
    INVOICES: '/subscriptions/invoices',
    USAGE: '/subscriptions/usage',
  },

  // Payments
  PAYMENTS: {
    CREATE_INTENT: '/payments/create-intent',
    CONFIRM: '/payments/confirm',
    WEBHOOK: '/payments/webhook',
    METHODS: '/payments/methods',
    HISTORY: '/payments/history',
  },

  // Clients
  CLIENTS: {
    LIST: '/clients',
    CREATE: '/clients',
    GET: '/clients/:id',
    UPDATE: '/clients/:id',
    DELETE: '/clients/:id',
    TEAMS: '/clients/:id/teams',
    CANDIDATES: '/clients/:id/candidates',
    BRANDING: '/clients/:id/branding',
    ANALYTICS: '/clients/:id/analytics',
  },

  // Admin
  ADMIN: {
    USERS: '/admin/users',
    INTERVIEWS: '/admin/interviews',
    ANALYTICS: '/admin/analytics',
    SETTINGS: '/admin/settings',
    SYSTEM: '/admin/system',
    REPORTS: '/admin/reports',
  },

  // Files
  FILES: {
    UPLOAD: '/files/upload',
    DELETE: '/files/:id',
    GET: '/files/:id',
    LIST: '/files',
  },

  // WebSocket
  WEBSOCKET: {
    INTERVIEW: '/socket/interview',
    VIDEO: '/socket/video',
    CHAT: '/socket/chat',
  },
};

// HTTP Status Codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  ACCEPTED: 202,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  METHOD_NOT_ALLOWED: 405,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
};

// API Response Messages
export const API_MESSAGES = {
  SUCCESS: {
    CREATED: 'Resource created successfully',
    UPDATED: 'Resource updated successfully',
    DELETED: 'Resource deleted successfully',
    FETCHED: 'Resource fetched successfully',
    LOGIN: 'Login successful',
    LOGOUT: 'Logout successful',
    REGISTER: 'Registration successful',
    PASSWORD_RESET: 'Password reset email sent',
    EMAIL_VERIFIED: 'Email verified successfully',
  },
  ERROR: {
    UNAUTHORIZED: 'Unauthorized access',
    FORBIDDEN: 'Access forbidden',
    NOT_FOUND: 'Resource not found',
    VALIDATION_ERROR: 'Validation error',
    INTERNAL_ERROR: 'Internal server error',
    RATE_LIMIT: 'Rate limit exceeded',
    INVALID_CREDENTIALS: 'Invalid credentials',
    EMAIL_EXISTS: 'Email already exists',
    WEAK_PASSWORD: 'Password is too weak',
    INVALID_TOKEN: 'Invalid or expired token',
    FILE_TOO_LARGE: 'File size too large',
    INVALID_FILE_TYPE: 'Invalid file type',
    SUBSCRIPTION_REQUIRED: 'Subscription required',
    FEATURE_NOT_AVAILABLE: 'Feature not available in your plan',
  },
};

// API Headers
export const API_HEADERS = {
  CONTENT_TYPE: 'Content-Type',
  AUTHORIZATION: 'Authorization',
  ACCEPT: 'Accept',
  USER_AGENT: 'User-Agent',
  X_API_KEY: 'X-API-Key',
  X_REQUEST_ID: 'X-Request-ID',
  X_CORRELATION_ID: 'X-Correlation-ID',
};

// API Timeouts
export const API_TIMEOUTS = {
  REQUEST: 30000, // 30 seconds
  UPLOAD: 300000, // 5 minutes
  DOWNLOAD: 300000, // 5 minutes
  WEBSOCKET: 60000, // 1 minute
};

// API Rate Limits
export const API_RATE_LIMITS = {
  AUTH: {
    LOGIN: { window: 900000, max: 5 }, // 5 attempts per 15 minutes
    REGISTER: { window: 3600000, max: 3 }, // 3 attempts per hour
    PASSWORD_RESET: { window: 3600000, max: 3 }, // 3 attempts per hour
  },
  GENERAL: {
    DEFAULT: { window: 900000, max: 100 }, // 100 requests per 15 minutes
    UPLOAD: { window: 3600000, max: 10 }, // 10 uploads per hour
    AI_GENERATION: { window: 3600000, max: 50 }, // 50 generations per hour
  },
};

// File Upload Limits
export const FILE_LIMITS = {
  MAX_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_TYPES: [
    'image/jpeg',
    'image/png',
    'image/gif',
    'video/mp4',
    'video/webm',
    'audio/mpeg',
    'audio/wav',
    'application/pdf',
    'text/plain',
    'application/json',
    'text/csv',
  ],
  MAX_FILES: 10,
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100,
  MIN_LIMIT: 1,
};

// Sorting
export const SORT_ORDER = {
  ASC: 'asc',
  DESC: 'desc',
};

// Export formats
export const EXPORT_FORMATS = {
  PDF: 'pdf',
  CSV: 'csv',
  JSON: 'json',
  EXCEL: 'xlsx',
  WORD: 'docx',
};

// Question Types
export const QUESTION_TYPES = {
  TEXT: 'text',
  MULTIPLE_CHOICE: 'multiple_choice',
  TRUE_FALSE: 'true_false',
  ESSAY: 'essay',
  CODE: 'code',
  VIDEO: 'video',
  AUDIO: 'audio',
  SCENARIO: 'scenario',
  RATING: 'rating',
  RANKING: 'ranking',
};

// Interview Status
export const INTERVIEW_STATUS = {
  DRAFT: 'draft',
  SCHEDULED: 'scheduled',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
  EXPIRED: 'expired',
};

// User Roles
export const USER_ROLES = {
  USER: 'user',
  ADMIN: 'admin',
  CLIENT: 'client',
  INTERVIEWER: 'interviewer',
  CANDIDATE: 'candidate',
};

// Subscription Plans
export const SUBSCRIPTION_PLANS = {
  BASIC: 'basic',
  PRO: 'pro',
  ENTERPRISE: 'enterprise',
};

// Notification Types
export const NOTIFICATION_TYPES = {
  EMAIL: 'email',
  PUSH: 'push',
  SMS: 'sms',
  IN_APP: 'in_app',
};

// WebSocket Events
export const WEBSOCKET_EVENTS = {
  // Interview Events
  INTERVIEW_START: 'interview:start',
  INTERVIEW_END: 'interview:end',
  INTERVIEW_PAUSE: 'interview:pause',
  INTERVIEW_RESUME: 'interview:resume',
  
  // Question Events
  QUESTION_ASKED: 'question:asked',
  QUESTION_ANSWERED: 'question:answered',
  QUESTION_TIMEOUT: 'question:timeout',
  
  // Video Call Events
  VIDEO_JOIN: 'video:join',
  VIDEO_LEAVE: 'video:leave',
  VIDEO_MUTE: 'video:mute',
  VIDEO_UNMUTE: 'video:unmute',
  VIDEO_PAUSE: 'video:pause',
  VIDEO_RESUME: 'video:resume',
  
  // Chat Events
  CHAT_MESSAGE: 'chat:message',
  CHAT_TYPING: 'chat:typing',
  
  // System Events
  CONNECTION: 'connection',
  DISCONNECT: 'disconnect',
  ERROR: 'error',
  RECONNECT: 'reconnect',
};

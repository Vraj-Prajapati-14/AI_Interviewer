# AI Interviewer Platform API Documentation

## Overview

The AI Interviewer Platform API provides a comprehensive set of endpoints for managing interviews, questions, users, and AI-powered features. This documentation covers all available endpoints, request/response formats, and authentication methods.

## Base URL

```
Production: https://api.aiinterviewer.com
Development: http://localhost:5000
```

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Rate Limiting

- **Standard users**: 100 requests per hour
- **Premium users**: 1000 requests per hour
- **Admin users**: 5000 requests per hour

## Response Format

All API responses follow a consistent format:

```json
{
  "success": true,
  "data": {
    // Response data
  },
  "message": "Operation completed successfully",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

Error responses:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": {
      "field": "email",
      "issue": "Email is required"
    }
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Endpoints

### Authentication

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password

### Users

- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `PUT /api/users/password` - Change password
- `DELETE /api/users/account` - Delete account
- `GET /api/users/dashboard` - Get dashboard data
- `GET /api/users/notifications` - Get notifications

### Interviews

- `POST /api/interviews` - Create interview
- `GET /api/interviews` - Get interviews list
- `GET /api/interviews/:id` - Get interview details
- `PUT /api/interviews/:id` - Update interview
- `DELETE /api/interviews/:id` - Delete interview
- `POST /api/interviews/:id/start` - Start interview
- `POST /api/interviews/:id/end` - End interview
- `GET /api/interviews/:id/report` - Get interview report

### Questions

- `POST /api/questions` - Create question
- `GET /api/questions` - Get questions list
- `GET /api/questions/:id` - Get question details
- `PUT /api/questions/:id` - Update question
- `DELETE /api/questions/:id` - Delete question
- `POST /api/questions/bulk` - Bulk create questions
- `POST /api/questions/import` - Import questions
- `GET /api/questions/export` - Export questions
- `GET /api/questions/categories` - Get question categories

### AI Generator

- `POST /api/ai-generator/generate` - Generate questions
- `GET /api/ai-generator/history` - Get generation history
- `POST /api/ai-generator/save` - Save generated questions
- `GET /api/ai-generator/templates` - Get generation templates
- `POST /api/ai-generator/templates` - Create template
- `PUT /api/ai-generator/templates/:id` - Update template
- `DELETE /api/ai-generator/templates/:id` - Delete template
- `POST /api/ai-generator/analyze` - Analyze responses

### Video Call

- `POST /api/video-call/rooms` - Create video room
- `POST /api/video-call/rooms/:roomId/join` - Join room
- `POST /api/video-call/rooms/:roomId/leave` - Leave room
- `GET /api/video-call/rooms/:roomId` - Get room info
- `POST /api/video-call/rooms/:roomId/record` - Start recording
- `POST /api/video-call/rooms/:roomId/stop-record` - Stop recording
- `GET /api/video-call/rooms/:roomId/recording` - Get recording
- `POST /api/video-call/token` - Generate access token

### Subscriptions

- `POST /api/subscriptions` - Create subscription
- `GET /api/subscriptions` - Get subscriptions
- `GET /api/subscriptions/:id` - Get subscription details
- `PUT /api/subscriptions/:id` - Update subscription
- `DELETE /api/subscriptions/:id` - Cancel subscription
- `GET /api/subscriptions/plans` - Get subscription plans
- `GET /api/subscriptions/usage` - Get usage statistics

### Admin (Admin only)

- `GET /api/admin/dashboard` - Admin dashboard
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:id` - Update user
- `DELETE /api/admin/users/:id` - Delete user
- `GET /api/admin/analytics` - Get analytics
- `GET /api/admin/system-health` - Get system health
- `GET /api/admin/logs` - Get system logs
- `GET /api/admin/settings` - Get system settings
- `POST /api/admin/settings` - Update system settings

### Client (Client only)

- `GET /api/client/dashboard` - Client dashboard
- `GET /api/client/users` - Get client users
- `POST /api/client/users` - Create client user
- `PUT /api/client/users/:id` - Update client user
- `DELETE /api/client/users/:id` - Delete client user
- `GET /api/client/interviews` - Get client interviews
- `GET /api/client/analytics` - Get client analytics
- `GET /api/client/question-banks` - Get question banks
- `POST /api/client/question-banks` - Create question bank
- `GET /api/client/reports` - Get client reports

## WebSocket Events

### Connection

```javascript
// Connect to WebSocket
const socket = io('http://localhost:5000');

// Join interview room
socket.emit('join-interview', {
  interviewId: 'interview-uuid',
  userId: 'user-uuid'
});
```

### Events

- `interview-message` - Receive interview messages
- `video-offer` - Receive video call offer
- `video-answer` - Receive video call answer
- `ice-candidate` - Receive ICE candidate
- `typing-start` - User started typing
- `typing-stop` - User stopped typing

## Error Codes

| Code | Description |
|------|-------------|
| `VALIDATION_ERROR` | Input validation failed |
| `AUTHENTICATION_ERROR` | Authentication failed |
| `AUTHORIZATION_ERROR` | Insufficient permissions |
| `NOT_FOUND` | Resource not found |
| `RATE_LIMIT_EXCEEDED` | Rate limit exceeded |
| `SUBSCRIPTION_REQUIRED` | Active subscription required |
| `INTERNAL_ERROR` | Server error |

## SDKs and Libraries

### JavaScript/Node.js

```bash
npm install ai-interviewer-sdk
```

```javascript
import { AIInterviewerAPI } from 'ai-interviewer-sdk';

const api = new AIInterviewerAPI({
  baseURL: 'http://localhost:5000',
  token: 'your-jwt-token'
});

// Create interview
const interview = await api.interviews.create({
  title: 'Frontend Developer Interview',
  type: 'video',
  startTime: new Date()
});
```

### Python

```bash
pip install ai-interviewer-python
```

```python
from ai_interviewer import AIInterviewerAPI

api = AIInterviewerAPI(
    base_url='http://localhost:5000',
    token='your-jwt-token'
)

# Create interview
interview = api.interviews.create({
    'title': 'Frontend Developer Interview',
    'type': 'video',
    'startTime': datetime.now()
})
```

## Support

For API support and questions:

- **Email**: api-support@aiinterviewer.com
- **Documentation**: https://docs.aiinterviewer.com
- **Status Page**: https://status.aiinterviewer.com

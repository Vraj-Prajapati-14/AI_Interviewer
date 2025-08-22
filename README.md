# AI Interviewer Platform

A comprehensive AI-powered interview platform with video calls, question bank management, and advanced analytics.

## 🚀 Features

### Core Features
- **AI-Powered Video Interviews** - Real-time video calls with AI interviewer
- **Question Bank Management** - Create, manage, and organize custom questions
- **AI Question Generator** - Generate contextual questions using AI
- **Advanced Analytics** - Comprehensive reporting and performance insights
- **Multi-tenant Architecture** - Support for multiple clients and organizations
- **Subscription Management** - Flexible pricing tiers and billing

### Technical Features
- **Real-time Communication** - WebRTC for video/audio calls
- **Security & Anti-cheating** - Tab switching detection, screen recording
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Scalable Architecture** - Microservices-ready structure
- **API-First Design** - RESTful APIs with comprehensive documentation

## 🏗️ Architecture

```
ai-interviewer/
├── client/          # React frontend application
├── server/          # Node.js/Express backend API
├── shared/          # Shared utilities and types
├── docker/          # Docker configuration
├── docs/            # Documentation
└── tests/           # Test suites
```

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Socket.io** for real-time communication
- **WebRTC** for video calls
- **Monaco Editor** for code editing

### Backend
- **Node.js** with Express
- **PostgreSQL** for primary database
- **Redis** for caching and sessions
- **OpenAI GPT-4** for AI features
- **Stripe** for payments
- **Cloudinary** for file storage

### DevOps
- **Docker** for containerization
- **Nginx** for reverse proxy
- **GitHub Actions** for CI/CD
- **Sentry** for error monitoring

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm 9+
- PostgreSQL 14+
- Redis 6+
- Docker (optional)

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-org/ai-interviewer.git
   cd ai-interviewer
   ```

2. **Install dependencies**
   ```bash
   npm run install:all
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Set up database**
   ```bash
   npm run setup:db
   ```

5. **Start development servers**
   ```bash
   npm run dev
   ```

### Docker Setup

```bash
# Build and start all services
npm run docker:build
npm run docker:up

# Stop services
npm run docker:down
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/ai_interviewer
REDIS_URL=redis://localhost:6379

# AI Services
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=gpt-4

# Payment
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_webhook_secret

# File Storage
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password

# JWT
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d

# Server
PORT=5000
NODE_ENV=development
```

## 📚 Documentation

- [API Documentation](./docs/api/)
- [Architecture Guide](./docs/architecture.md)
- [Deployment Guide](./docs/deployment.md)
- [Contributing Guide](./docs/contributing.md)

## 🧪 Testing

```bash
# Run all tests
npm test

# Run client tests only
npm run test:client

# Run server tests only
npm run test:server

# Run e2e tests
npm run test:e2e
```

## 🚀 Deployment

### Production Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Set up production environment**
   ```bash
   cp .env.example .env.production
   # Configure production environment variables
   ```

3. **Deploy using Docker**
   ```bash
   npm run docker:build
   npm run docker:up
   ```

### Environment-Specific Configurations

- **Development**: `npm run dev`
- **Staging**: `npm run build && npm run start:staging`
- **Production**: `npm run build && npm run start:production`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [docs/](./docs/)
- **Issues**: [GitHub Issues](https://github.com/your-org/ai-interviewer/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-org/ai-interviewer/discussions)
- **Email**: support@ai-interviewer.com

## 🏆 Roadmap

### Phase 1 (Current)
- [x] Basic project structure
- [x] Authentication system
- [x] Question bank management
- [ ] Video call integration
- [ ] AI question generation

### Phase 2 (Next)
- [ ] Advanced analytics
- [ ] Multi-tenant support
- [ ] White-label solution
- [ ] Mobile app

### Phase 3 (Future)
- [ ] AI-powered insights
- [ ] Integration marketplace
- [ ] Advanced security features
- [ ] Global deployment

---

**Built with ❤️ by the AI Interviewer Team**

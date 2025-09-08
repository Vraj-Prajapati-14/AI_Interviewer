# 🚀 Quick Start Guide - School Management System

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (v6 or higher) - [Download here](https://www.mongodb.com/try/download/community)
- **Git** - [Download here](https://git-scm.com/)
- **Code Editor** (VS Code recommended)

## 🛠️ Installation Steps

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd school-management-system
```

### 2. Backend Setup

#### Install Dependencies
```bash
cd backend
npm install
```

#### Environment Configuration
```bash
# Copy environment template
cp .env.example .env

# Edit .env file with your configurations
nano .env  # or use your preferred editor
```

**Required Environment Variables:**
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/school_management
JWT_SECRET=your-super-secret-jwt-key-here
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

#### Start Backend Server
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The backend server will start on `http://localhost:5000`

### 3. Frontend Setup

#### Install Dependencies
```bash
cd ../frontend
npm install
```

#### Start Frontend Development Server
```bash
npm run dev
```

The frontend will start on `http://localhost:3000`

### 4. Database Setup

#### Start MongoDB
```bash
# If using local MongoDB
mongod

# If using MongoDB service (Linux)
sudo systemctl start mongod

# If using MongoDB service (macOS with Homebrew)
brew services start mongodb/brew/mongodb-community
```

#### Seed Initial Data (Optional)
```bash
cd backend
npm run seed
```

This will create:
- Admin user: `admin@school.com` / `password123`
- Sample students and teachers
- Sample classes and subjects

## 🎯 First Steps After Installation

### 1. Access the Application
- Open your browser and go to `http://localhost:3000`
- Login with admin credentials: `admin@school.com` / `password123`

### 2. Basic Configuration
1. **Update Admin Profile**
   - Go to Profile → Edit Profile
   - Update your information

2. **Create School Information**
   - Go to Settings → School Settings
   - Add school name, address, contact info

3. **Add Users**
   - Go to Users → Add New User
   - Create teachers, students, and parents

4. **Set Up Classes**
   - Go to Classes → Create Class
   - Assign teachers and students

5. **Configure Subjects**
   - Go to Subjects → Add Subject
   - Assign to classes and teachers

## 📱 Mobile App Setup (Optional)

### Prerequisites
- **React Native CLI** - `npm install -g react-native-cli`
- **Android Studio** (for Android development)
- **Xcode** (for iOS development - macOS only)

### Setup Steps
```bash
cd mobile
npm install

# For Android
npx react-native run-android

# For iOS (macOS only)
npx react-native run-ios
```

## 🧪 Running Tests

### Backend Tests
```bash
cd backend
npm test

# With coverage
npm run test:coverage

# Watch mode
npm run test:watch
```

### Frontend Tests
```bash
cd frontend
npm test

# With coverage
npm run test:coverage
```

## 🔧 Development Tools

### Recommended VS Code Extensions
- ES7+ React/Redux/React-Native snippets
- Prettier - Code formatter
- ESLint
- MongoDB for VS Code
- Thunder Client (API testing)
- GitLens

### Browser Extensions
- React Developer Tools
- Redux DevTools

## 📊 API Documentation

Once the backend is running, you can access:
- **API Documentation**: `http://localhost:5000/api/docs`
- **Health Check**: `http://localhost:5000/health`

## 🐛 Troubleshooting

### Common Issues

#### MongoDB Connection Error
```bash
# Check if MongoDB is running
sudo systemctl status mongod

# Start MongoDB if not running
sudo systemctl start mongod
```

#### Port Already in Use
```bash
# Kill process using port 5000
sudo lsof -ti:5000 | xargs kill -9

# Or use different port in .env file
PORT=5001
```

#### Node Modules Issues
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

#### CORS Issues
- Ensure `FRONTEND_URL` in backend `.env` matches your frontend URL
- Check if backend server is running on correct port

### Getting Help

1. **Check the logs** in terminal for error messages
2. **Review the documentation** in the `/docs` folder
3. **Check GitHub Issues** for known problems
4. **Create a new issue** if problem persists

## 🚀 Deployment

### Quick Deploy to Heroku

#### Backend
```bash
cd backend
heroku create your-app-name-backend
heroku addons:create mongolab:sandbox
git push heroku main
```

#### Frontend
```bash
cd frontend
npm run build
# Deploy to Netlify, Vercel, or your preferred platform
```

### Environment Variables for Production
```env
NODE_ENV=production
MONGODB_URI=your-production-mongodb-uri
JWT_SECRET=your-production-jwt-secret
FRONTEND_URL=https://your-frontend-domain.com
```

## 📚 Next Steps

1. **Customize the UI** - Modify colors, logos, and branding
2. **Add Features** - Implement additional modules as needed
3. **Configure Email** - Set up SMTP for notifications
4. **Set Up Monitoring** - Add error tracking and performance monitoring
5. **Security Review** - Implement additional security measures
6. **Backup Strategy** - Set up automated database backups

## 📖 Documentation

- **API Reference**: `/docs/api.md`
- **Database Schema**: `/docs/database-schema.md`
- **Security Guide**: `/docs/security-plan.md`
- **Deployment Guide**: `/docs/deployment.md`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📞 Support

- **Email**: support@schoolms.com
- **Documentation**: [Link to docs]
- **GitHub Issues**: [Link to issues]
- **Community Forum**: [Link to forum]

---

**Happy Coding! 🎉**

If you encounter any issues during setup, please check our troubleshooting guide or create an issue in the repository.
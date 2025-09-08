# School Management System - Keka Inspired

A comprehensive school management system built with the MERN stack, inspired by Keka HR software.

## 🚀 Features

### For Students
- View grades and academic progress
- Submit assignments online
- Check attendance records
- Access class timetables
- Communicate with teachers
- View fee status and payment history

### For Teachers
- Manage class attendance
- Grade assignments and exams
- Create and distribute assignments
- Communicate with students and parents
- Generate progress reports
- Manage class timetables

### For Parents
- Monitor child's academic progress
- View attendance and grades
- Pay fees online
- Communicate with teachers
- Receive notifications about events

### For Administrators
- Manage users (students, teachers, parents)
- Generate comprehensive reports
- Manage fee structures and payments
- Configure system settings
- Monitor system usage

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React Web     │    │  React Native   │    │   Admin Panel   │
│   Frontend      │    │   Mobile App    │    │   Dashboard     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 │
                    ┌─────────────────┐
                    │   Express.js    │
                    │   Backend API   │
                    └─────────────────┘
                                 │
                    ┌─────────────────┐
                    │    MongoDB      │
                    │   Database      │
                    └─────────────────┘
```

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **Multer** - File upload handling
- **Nodemailer** - Email service
- **Socket.io** - Real-time communication

### Frontend (Web)
- **React.js** - UI framework
- **Redux Toolkit** - State management
- **React Router** - Navigation
- **Material-UI** - Component library
- **Axios** - HTTP client
- **React Query** - Data fetching
- **Formik** - Form handling
- **Chart.js** - Data visualization

### Mobile
- **React Native** - Mobile framework
- **React Navigation** - Navigation
- **Redux Toolkit** - State management
- **React Native Paper** - UI components
- **AsyncStorage** - Local storage

### DevOps & Tools
- **Docker** - Containerization
- **Nginx** - Reverse proxy
- **PM2** - Process manager
- **Jest** - Testing framework
- **ESLint** - Code linting
- **Prettier** - Code formatting

## 📁 Project Structure

```
school-management-system/
├── backend/                 # Node.js backend
│   ├── src/
│   │   ├── controllers/     # Route controllers
│   │   ├── models/         # Mongoose models
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Custom middleware
│   │   ├── services/       # Business logic
│   │   ├── utils/          # Utility functions
│   │   └── config/         # Configuration files
│   ├── tests/              # Test files
│   └── uploads/            # File uploads
├── frontend/               # React web application
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom hooks
│   │   ├── services/       # API services
│   │   ├── store/          # Redux store
│   │   └── utils/          # Utility functions
│   └── public/             # Static files
├── mobile/                 # React Native app
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── screens/        # Screen components
│   │   ├── navigation/     # Navigation setup
│   │   └── services/       # API services
│   ├── android/            # Android specific files
│   └── ios/                # iOS specific files
└── docs/                   # Documentation
```

## 🚦 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (v6 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd school-management-system
```

2. Install backend dependencies:
```bash
cd backend
npm install
```

3. Install frontend dependencies:
```bash
cd ../frontend
npm install
```

4. Set up environment variables:
```bash
# Backend .env
cp backend/.env.example backend/.env
# Update the variables in .env file
```

5. Start MongoDB service

6. Run the application:
```bash
# Backend (Terminal 1)
cd backend
npm run dev

# Frontend (Terminal 2)
cd frontend
npm start
```

## 🔐 Security Features

- JWT-based authentication
- Role-based access control (RBAC)
- Input validation and sanitization
- Password hashing with bcrypt
- Rate limiting
- CORS protection
- File upload security
- Audit logging
- Data encryption at rest and in transit

## 📊 Key Metrics & Analytics

- Student performance tracking
- Attendance analytics
- Fee collection reports
- Teacher performance metrics
- System usage statistics
- Parent engagement metrics

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 🚀 Deployment

### Using Docker
```bash
docker-compose up -d
```

### Manual Deployment
1. Build frontend: `npm run build`
2. Set up production environment variables
3. Start backend with PM2: `pm2 start ecosystem.config.js`
4. Configure Nginx reverse proxy

## 📝 API Documentation

API documentation is available at `/api/docs` when running the backend server.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support, email support@schoolms.com or create an issue in the repository.
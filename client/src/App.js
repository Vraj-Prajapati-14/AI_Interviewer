import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './styles/globals.css';

// Context Providers
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { NotificationProvider } from './context/NotificationContext';

// Layout Components
import DashboardLayout from './components/layout/DashboardLayout';
import AdminLayout from './components/layout/AdminLayout';
import ClientLayout from './components/layout/ClientLayout';

// Public Pages
import Home from './pages/public/Home';
import About from './pages/public/About';
import Features from './pages/public/Features';
import Pricing from './pages/public/Pricing';
import Contact from './pages/public/Contact';
import Blog from './pages/public/Blog';
import Support from './pages/public/Support';
import Demo from './pages/public/Demo';
import CaseStudies from './pages/public/CaseStudies';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';
import TwoFactor from './pages/auth/TwoFactor';
import OAuth from './pages/auth/OAuth';

// Dashboard Pages
import Overview from './pages/dashboard/Overview';
import Interviews from './pages/dashboard/Interviews';
import Reports from './pages/dashboard/Reports';
import Profile from './pages/dashboard/Profile';
import Settings from './pages/dashboard/Settings';
import Subscription from './pages/dashboard/Subscription';
import Notifications from './pages/dashboard/Notifications';
import Help from './pages/dashboard/Help';

// Interview Pages
import InterviewSetup from './pages/interview/Setup';
import InterviewRoom from './pages/interview/Room';
import InterviewResults from './pages/interview/Results';
import InterviewReview from './pages/interview/Review';
import InterviewHistory from './pages/interview/History';
import InterviewAnalytics from './pages/interview/Analytics';

// Question Bank Pages
import QuestionBankDashboard from './pages/questionBank/Dashboard';
import QuestionBankQuestions from './pages/questionBank/Questions';
import QuestionBankCategories from './pages/questionBank/Categories';
import QuestionBankTemplates from './pages/questionBank/Templates';
import QuestionBankImport from './pages/questionBank/Import';
import QuestionBankExport from './pages/questionBank/Export';
import QuestionBankAnalytics from './pages/questionBank/Analytics';
import QuestionBankSharing from './pages/questionBank/Sharing';
import QuestionBankSettings from './pages/questionBank/Settings';

// AI Generator Pages
import AIGeneratorDashboard from './pages/aiGenerator/Dashboard';
import AIGeneratorGenerate from './pages/aiGenerator/Generate';
import AIGeneratorHistory from './pages/aiGenerator/History';
import AIGeneratorPrompts from './pages/aiGenerator/Prompts';
import AIGeneratorTemplates from './pages/aiGenerator/Templates';
import AIGeneratorSettings from './pages/aiGenerator/Settings';

// Client Pages
import ClientDashboard from './pages/client/Dashboard';
import ClientTeam from './pages/client/Team';
import ClientCandidates from './pages/client/Candidates';
import ClientInterviews from './pages/client/Interviews';
import ClientReports from './pages/client/Reports';
import ClientSettings from './pages/client/Settings';
import ClientBranding from './pages/client/Branding';
import ClientBilling from './pages/client/Billing';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminUsers from './pages/admin/Users';
import AdminInterviews from './pages/admin/Interviews';
import AdminAnalytics from './pages/admin/Analytics';
import AdminSettings from './pages/admin/Settings';
import AdminReports from './pages/admin/Reports';
import AdminQuestionBanks from './pages/admin/QuestionBanks';
import AdminAIGenerator from './pages/admin/AIGenerator';
import AdminClients from './pages/admin/Clients';
import AdminBilling from './pages/admin/Billing';
import AdminSystem from './pages/admin/System';

// Protected Route Component
import ProtectedRoute from './components/common/ProtectedRoute';

function App() {
  return (
    <ThemeProvider>
      <NotificationProvider>
        <AuthProvider>
          <Router>
            <div className="App">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/features" element={<Features />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/support" element={<Support />} />
                <Route path="/demo" element={<Demo />} />
                <Route path="/case-studies" element={<CaseStudies />} />

                {/* Auth Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password" element={<ResetPassword />} />
                <Route path="/2fa" element={<TwoFactor />} />
                <Route path="/oauth" element={<OAuth />} />

                {/* Dashboard Routes */}
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <DashboardLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<Overview />} />
                  <Route path="interviews" element={<Interviews />} />
                  <Route path="reports" element={<Reports />} />
                  <Route path="profile" element={<Profile />} />
                  <Route path="settings" element={<Settings />} />
                  <Route path="subscription" element={<Subscription />} />
                  <Route path="notifications" element={<Notifications />} />
                  <Route path="help" element={<Help />} />
                </Route>

                {/* Interview Routes */}
                <Route
                  path="/interview"
                  element={
                    <ProtectedRoute>
                      <DashboardLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route path="setup" element={<InterviewSetup />} />
                  <Route path="room/:id" element={<InterviewRoom />} />
                  <Route path="results/:id" element={<InterviewResults />} />
                  <Route path="review/:id" element={<InterviewReview />} />
                  <Route path="history" element={<InterviewHistory />} />
                  <Route path="analytics" element={<InterviewAnalytics />} />
                </Route>

                {/* Question Bank Routes */}
                <Route
                  path="/question-bank"
                  element={
                    <ProtectedRoute>
                      <DashboardLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<QuestionBankDashboard />} />
                  <Route path="questions" element={<QuestionBankQuestions />} />
                  <Route path="categories" element={<QuestionBankCategories />} />
                  <Route path="templates" element={<QuestionBankTemplates />} />
                  <Route path="import" element={<QuestionBankImport />} />
                  <Route path="export" element={<QuestionBankExport />} />
                  <Route path="analytics" element={<QuestionBankAnalytics />} />
                  <Route path="sharing" element={<QuestionBankSharing />} />
                  <Route path="settings" element={<QuestionBankSettings />} />
                </Route>

                {/* AI Generator Routes */}
                <Route
                  path="/ai-generator"
                  element={
                    <ProtectedRoute>
                      <DashboardLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<AIGeneratorDashboard />} />
                  <Route path="generate" element={<AIGeneratorGenerate />} />
                  <Route path="history" element={<AIGeneratorHistory />} />
                  <Route path="prompts" element={<AIGeneratorPrompts />} />
                  <Route path="templates" element={<AIGeneratorTemplates />} />
                  <Route path="settings" element={<AIGeneratorSettings />} />
                </Route>

                {/* Client Routes */}
                <Route
                  path="/client"
                  element={
                    <ProtectedRoute requiredRole="client">
                      <ClientLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<ClientDashboard />} />
                  <Route path="team" element={<ClientTeam />} />
                  <Route path="candidates" element={<ClientCandidates />} />
                  <Route path="interviews" element={<ClientInterviews />} />
                  <Route path="reports" element={<ClientReports />} />
                  <Route path="settings" element={<ClientSettings />} />
                  <Route path="branding" element={<ClientBranding />} />
                  <Route path="billing" element={<ClientBilling />} />
                </Route>

                {/* Admin Routes */}
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute requiredRole="admin">
                      <AdminLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<AdminDashboard />} />
                  <Route path="users" element={<AdminUsers />} />
                  <Route path="interviews" element={<AdminInterviews />} />
                  <Route path="analytics" element={<AdminAnalytics />} />
                  <Route path="settings" element={<AdminSettings />} />
                  <Route path="reports" element={<AdminReports />} />
                  <Route path="question-banks" element={<AdminQuestionBanks />} />
                  <Route path="ai-generator" element={<AdminAIGenerator />} />
                  <Route path="clients" element={<AdminClients />} />
                  <Route path="billing" element={<AdminBilling />} />
                  <Route path="system" element={<AdminSystem />} />
                </Route>

                {/* 404 Route */}
                <Route path="*" element={<div>404 - Page Not Found</div>} />
              </Routes>
            </div>
          </Router>
        </AuthProvider>
      </NotificationProvider>
    </ThemeProvider>
  );
}

export default App;

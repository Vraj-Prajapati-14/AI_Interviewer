import React, { useState, useEffect } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { userAPI } from '../../../services/api';
import Button from '../../../components/common/Button';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState({
    totalInterviews: 0,
    completedInterviews: 0,
    upcomingInterviews: 0,
    averageScore: 0,
    recentInterviews: [],
    notifications: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await userAPI.getDashboard();
      setDashboardData(response.data);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard__header">
        <h1 className="dashboard__title">
          Welcome back, {user?.firstName || 'User'}!
        </h1>
        <p className="dashboard__subtitle">
          Here's what's happening with your interviews today.
        </p>
      </div>

      <div className="dashboard__stats">
        <div className="stat-card">
          <div className="stat-card__icon stat-card__icon--interviews">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
            </svg>
          </div>
          <div className="stat-card__content">
            <h3 className="stat-card__value">{dashboardData.totalInterviews}</h3>
            <p className="stat-card__label">Total Interviews</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card__icon stat-card__icon--completed">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
            </svg>
          </div>
          <div className="stat-card__content">
            <h3 className="stat-card__value">{dashboardData.completedInterviews}</h3>
            <p className="stat-card__label">Completed</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card__icon stat-card__icon--upcoming">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
            </svg>
          </div>
          <div className="stat-card__content">
            <h3 className="stat-card__value">{dashboardData.upcomingInterviews}</h3>
            <p className="stat-card__label">Upcoming</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card__icon stat-card__icon--score">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          </div>
          <div className="stat-card__content">
            <h3 className="stat-card__value">{dashboardData.averageScore.toFixed(1)}</h3>
            <p className="stat-card__label">Average Score</p>
          </div>
        </div>
      </div>

      <div className="dashboard__content">
        <div className="dashboard__section">
          <div className="section-header">
            <h2 className="section-title">Recent Interviews</h2>
            <Button variant="outline" size="small">
              View All
            </Button>
          </div>
          
          <div className="interviews-list">
            {dashboardData.recentInterviews.length > 0 ? (
              dashboardData.recentInterviews.map((interview) => (
                <div key={interview.id} className="interview-item">
                  <div className="interview-item__info">
                    <h4 className="interview-item__title">{interview.title}</h4>
                    <p className="interview-item__date">
                      {new Date(interview.startTime).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="interview-item__status">
                    <span className={`status-badge status-badge--${interview.status}`}>
                      {interview.status}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">
                <p>No recent interviews</p>
                <Button variant="primary" size="small">
                  Schedule Interview
                </Button>
              </div>
            )}
          </div>
        </div>

        <div className="dashboard__section">
          <div className="section-header">
            <h2 className="section-title">Notifications</h2>
            <Button variant="outline" size="small">
              Mark All Read
            </Button>
          </div>
          
          <div className="notifications-list">
            {dashboardData.notifications.length > 0 ? (
              dashboardData.notifications.map((notification) => (
                <div key={notification.id} className="notification-item">
                  <div className="notification-item__icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
                    </svg>
                  </div>
                  <div className="notification-item__content">
                    <p className="notification-item__message">{notification.message}</p>
                    <span className="notification-item__time">
                      {new Date(notification.createdAt).toLocaleTimeString()}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">
                <p>No new notifications</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

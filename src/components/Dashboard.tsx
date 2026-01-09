import React, { useState } from 'react';
import '../App.css';
import StudentsPage from './StudentsPage';
import FeesPage from './FeesPage';
import ReportsPage from './ReportsPage';
import SettingsPage from './SettingsPage';

interface DashboardProps {
  page: string;
}

const Dashboard: React.FC<DashboardProps> = ({ page }) => {
  const [stats] = useState({
    totalStudents: 1250,
    totalCollected: 850000,
    pendingFees: 150000,
    collectionRate: 85
  });

  const renderPage = () => {
    switch(page) {
      case 'students':
        return <StudentsPage />;
      case 'fees':
        return <FeesPage />;
      case 'reports':
        return <ReportsPage />;
      case 'settings':
        return <SettingsPage />;
      case 'dashboard':
      default:
        return (
          <div className="dashboard-content">
            <div className="container">
              <div className="dashboard-header">
                <h1><i className="fas fa-tachometer-alt"></i> Dashboard</h1>
                <div className="user-info">
                  <i className="fas fa-user-circle"></i>
                  <span>Admin User</span>
                </div>
              </div>

              {/* Stats Cards */}
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon">
                    <i className="fas fa-users"></i>
                  </div>
                  <div className="stat-info">
                    <h3>{stats.totalStudents.toLocaleString()}</h3>
                    <p>Total Students</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">
                    <i className="fas fa-money-bill-wave"></i>
                  </div>
                  <div className="stat-info">
                    <h3>${(stats.totalCollected / 1000).toFixed(0)}K</h3>
                    <p>Total Collected</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">
                    <i className="fas fa-exclamation-triangle"></i>
                  </div>
                  <div className="stat-info">
                    <h3>${(stats.pendingFees / 1000).toFixed(0)}K</h3>
                    <p>Pending Fees</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">
                    <i className="fas fa-percentage"></i>
                  </div>
                  <div className="stat-info">
                    <h3>{stats.collectionRate}%</h3>
                    <p>Collection Rate</p>
                  </div>
                </div>
              </div>

              {/* Charts and Tables Section */}
              <div className="dashboard-grid">
                <div className="dashboard-card">
                  <h3><i className="fas fa-chart-pie"></i> Fee Collection Overview</h3>
                  <div className="chart-placeholder">
                    <p>Fee Collection Chart</p>
                    <div className="chart-stats">
                      <div className="chart-stat">
                        <span className="stat-label">Paid</span>
                        <span className="stat-value">85%</span>
                      </div>
                      <div className="chart-stat">
                        <span className="stat-label">Pending</span>
                        <span className="stat-value">15%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="dashboard-card">
                  <h3><i className="fas fa-list"></i> Recent Activities</h3>
                  <div className="activity-list">
                    <div className="activity-item">
                      <div className="activity-icon">
                        <i className="fas fa-user-plus"></i>
                      </div>
                      <div className="activity-content">
                        <p><strong>New Student</strong> registered</p>
                        <small>John Doe - 2 hours ago</small>
                      </div>
                    </div>
                    <div className="activity-item">
                      <div className="activity-icon">
                        <i className="fas fa-money-bill-wave"></i>
                      </div>
                      <div className="activity-content">
                        <p><strong>Fee Payment</strong> received</p>
                        <small>Jane Smith - 4 hours ago</small>
                      </div>
                    </div>
                    <div className="activity-item">
                      <div className="activity-icon">
                        <i className="fas fa-exclamation-triangle"></i>
                      </div>
                      <div className="activity-content">
                        <p><strong>Fee Due</strong> notification sent</p>
                        <small>Mike Johnson - 6 hours ago</small>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="dashboard-card full-width">
                  <h3><i className="fas fa-table"></i> Recent Fee Transactions</h3>
                  <div className="table-responsive">
                    <table>
                      <thead>
                        <tr>
                          <th>Student Name</th>
                          <th>Roll No</th>
                          <th>Amount</th>
                          <th>Status</th>
                          <th>Date</th>
                          <th>Payment Method</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>John Doe</td>
                          <td>STU001</td>
                          <td>$500</td>
                          <td><span className="status paid">Paid</span></td>
                          <td>2024-01-15</td>
                          <td>Credit Card</td>
                          <td><button className="btn-small">View</button></td>
                        </tr>
                        <tr>
                          <td>Jane Smith</td>
                          <td>STU002</td>
                          <td>$500</td>
                          <td><span className="status pending">Pending</span></td>
                          <td>2024-01-14</td>
                          <td>Bank Transfer</td>
                          <td><button className="btn-small">View</button></td>
                        </tr>
                        <tr>
                          <td>Mike Johnson</td>
                          <td>STU003</td>
                          <td>$500</td>
                          <td><span className="status paid">Paid</span></td>
                          <td>2024-01-13</td>
                          <td>Cash</td>
                          <td><button className="btn-small">View</button></td>
                        </tr>
                        <tr>
                          <td>Sarah Wilson</td>
                          <td>STU004</td>
                          <td>$500</td>
                          <td><span className="status paid">Paid</span></td>
                          <td>2024-01-12</td>
                          <td>Online</td>
                          <td><button className="btn-small">View</button></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return <main className="main-content">{renderPage()}</main>;
};

export default Dashboard;
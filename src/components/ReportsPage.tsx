import React, { useState } from 'react';
import '../App.css';

const ReportsPage: React.FC = () => {
  const [reports] = useState([
    { id: 1, studentName: 'John Doe', rollNo: 'STU001', course: 'Computer Science', amount: 2000, collected: 1500, pending: 500, status: 'pending', lastPayment: '2024-01-15' },
    { id: 2, studentName: 'Jane Smith', rollNo: 'STU002', course: 'Mathematics', amount: 2000, collected: 2000, pending: 0, status: 'paid', lastPayment: '2024-01-14' },
    { id: 3, studentName: 'Mike Johnson', rollNo: 'STU003', course: 'Physics', amount: 2000, collected: 2000, pending: 0, status: 'paid', lastPayment: '2024-01-13' },
    { id: 4, studentName: 'Sarah Wilson', rollNo: 'STU004', course: 'Chemistry', amount: 2000, collected: 1500, pending: 500, status: 'pending', lastPayment: '2024-01-12' },
    { id: 5, studentName: 'Robert Brown', rollNo: 'STU005', course: 'Computer Science', amount: 2000, collected: 1000, pending: 1000, status: 'overdue', lastPayment: '2024-01-10' }
  ]);

  return (
    <div className="reports-content">
      <div className="container">
        <div className="page-header">
          <h1><i className="fas fa-chart-bar"></i> Reports & Analytics</h1>
          <div className="header-actions">
            <button className="btn btn-success">
              <i className="fas fa-file-export"></i> Export Report
            </button>
            <button className="btn btn-primary">
              <i className="fas fa-sync-alt"></i> Refresh Data
            </button>
          </div>
        </div>

        {/* Report Filters */}
        <div className="report-filters">
          <div className="filter-group">
            <label htmlFor="reportType"><i className="fas fa-file-alt"></i> Report Type</label>
            <select id="reportType">
              <option value="daily">Daily Report</option>
              <option value="weekly">Weekly Report</option>
              <option value="monthly">Monthly Report</option>
              <option value="yearly">Yearly Report</option>
              <option value="custom">Custom Report</option>
            </select>
          </div>
          <div className="filter-group">
            <label htmlFor="startDate"><i className="fas fa-calendar"></i> Start Date</label>
            <input type="date" id="startDate" />
          </div>
          <div className="filter-group">
            <label htmlFor="endDate"><i className="fas fa-calendar"></i> End Date</label>
            <input type="date" id="endDate" />
          </div>
          <div className="filter-group">
            <label htmlFor="courseFilter"><i className="fas fa-graduation-cap"></i> Course</label>
            <select id="courseFilter">
              <option value="">All Courses</option>
              <option value="cs">Computer Science</option>
              <option value="math">Mathematics</option>
              <option value="physics">Physics</option>
              <option value="chemistry">Chemistry</option>
            </select>
          </div>
          <button className="btn btn-primary">
            <i className="fas fa-chart-line"></i> Generate Report
          </button>
        </div>

        {/* Report Summary Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">
              <i className="fas fa-dollar-sign"></i>
            </div>
            <div className="stat-info">
              <h3>$850K</h3>
              <p>Total Collected</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <i className="fas fa-exclamation-circle"></i>
            </div>
            <div className="stat-info">
              <h3>$150K</h3>
              <p>Pending Amount</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <i className="fas fa-users"></i>
            </div>
            <div className="stat-info">
              <h3>1,250</h3>
              <p>Total Students</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <i className="fas fa-percentage"></i>
            </div>
            <div className="stat-info">
              <h3>85%</h3>
              <p>Collection Rate</p>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="reports-grid">
          <div className="report-card">
            <h3><i className="fas fa-chart-pie"></i> Fee Collection by Status</h3>
            <div className="chart-placeholder">
              <p>Fee Collection Distribution Chart</p>
              <div className="chart-stats">
                <div className="chart-stat">
                  <span className="stat-label">Paid</span>
                  <span className="stat-value">85%</span>
                </div>
                <div className="chart-stat">
                  <span className="stat-label">Pending</span>
                  <span className="stat-value">12%</span>
                </div>
                <div className="chart-stat">
                  <span className="stat-label">Overdue</span>
                  <span className="stat-value">3%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="report-card">
            <h3><i className="fas fa-chart-line"></i> Monthly Collection Trend</h3>
            <div className="chart-placeholder">
              <p>Monthly Fee Collection Trend</p>
              <div className="chart-placeholder-image">
                <i className="fas fa-chart-line"></i>
              </div>
            </div>
          </div>

          <div className="report-card">
            <h3><i className="fas fa-chart-bar"></i> Collection by Course</h3>
            <div className="chart-placeholder">
              <p>Fee Collection by Course Chart</p>
              <div className="chart-placeholder-image">
                <i className="fas fa-chart-bar"></i>
              </div>
            </div>
          </div>

          <div className="report-card">
            <h3><i className="fas fa-exclamation-triangle"></i> Pending Fees Summary</h3>
            <div className="pending-fees-list">
              <div className="pending-fee-item">
                <div className="fee-info">
                  <span className="student-name">John Doe</span>
                  <span className="roll-no">STU001</span>
                </div>
                <div className="fee-amount">$500</div>
                <div className="fee-days">Due in 5 days</div>
              </div>
              <div className="pending-fee-item">
                <div className="fee-info">
                  <span className="student-name">Jane Smith</span>
                  <span className="roll-no">STU002</span>
                </div>
                <div className="fee-amount">$500</div>
                <div className="fee-days">Overdue by 3 days</div>
              </div>
              <div className="pending-fee-item">
                <div className="fee-info">
                  <span className="student-name">Robert Brown</span>
                  <span className="roll-no">STU005</span>
                </div>
                <div className="fee-amount">$500</div>
                <div className="fee-days">Overdue by 10 days</div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Report Table */}
        <div className="report-card full-width">
          <h3><i className="fas fa-table"></i> Detailed Fee Report</h3>
          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Roll No</th>
                  <th>Course</th>
                  <th>Amount</th>
                  <th>Collected</th>
                  <th>Pending</th>
                  <th>Status</th>
                  <th>Last Payment</th>
                </tr>
              </thead>
              <tbody>
                {reports.map(report => (
                  <tr key={report.id}>
                    <td>{report.studentName}</td>
                    <td>{report.rollNo}</td>
                    <td>{report.course}</td>
                    <td>${report.amount}</td>
                    <td>${report.collected}</td>
                    <td>${report.pending}</td>
                    <td><span className={`status ${report.status}`}>{report.status.charAt(0).toUpperCase() + report.status.slice(1)}</span></td>
                    <td>{report.lastPayment}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;
import React, { useState } from 'react';
import '../App.css';

const FeesPage: React.FC = () => {
  const [fees] = useState([
    { id: 1, studentName: 'John Doe', rollNo: 'STU001', amount: 500, description: 'Semester Fee', date: '2024-01-15', status: 'paid', paymentMethod: 'Credit Card' },
    { id: 2, studentName: 'Jane Smith', rollNo: 'STU002', amount: 500, description: 'Semester Fee', date: '2024-01-14', status: 'pending', paymentMethod: 'Bank Transfer' },
    { id: 3, studentName: 'Mike Johnson', rollNo: 'STU003', amount: 500, description: 'Semester Fee', date: '2024-01-13', status: 'paid', paymentMethod: 'Cash' },
    { id: 4, studentName: 'Sarah Wilson', rollNo: 'STU004', amount: 500, description: 'Semester Fee', date: '2024-01-12', status: 'paid', paymentMethod: 'Online' },
    { id: 5, studentName: 'Robert Brown', rollNo: 'STU005', amount: 500, description: 'Semester Fee', date: '2024-01-11', status: 'overdue', paymentMethod: 'Not Paid' }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingFee, setEditingFee] = useState<any>(null);

  const openModal = (fee: any = null) => {
    setEditingFee(fee);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingFee(null);
  };

  return (
    <div className="fees-content">
      <div className="container">
        <div className="page-header">
          <h1><i className="fas fa-money-bill-wave"></i> Fee Management</h1>
          <div className="header-actions">
            <button className="btn btn-primary" onClick={() => openModal()}>
              <i className="fas fa-plus"></i> Add Fee Record
            </button>
            <button className="btn btn-success">
              <i className="fas fa-file-pdf"></i> Generate Report
            </button>
          </div>
        </div>

        {/* Fee Summary Cards */}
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
              <i className="fas fa-receipt"></i>
            </div>
            <div className="stat-info">
              <h3>1,100</h3>
              <p>Total Records</p>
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

        {/* Search and Filter */}
        <div className="search-filter-section">
          <div className="search-box">
            <input type="text" placeholder="Search fee records..." />
            <i className="fas fa-search"></i>
          </div>
          <div className="filter-options">
            <select>
              <option value="">All Status</option>
              <option value="paid">Paid</option>
              <option value="pending">Pending</option>
              <option value="overdue">Overdue</option>
            </select>
            <select>
              <option value="">All Methods</option>
              <option value="cash">Cash</option>
              <option value="bank">Bank Transfer</option>
              <option value="credit">Credit Card</option>
              <option value="online">Online</option>
            </select>
            <input type="month" />
          </div>
        </div>

        {/* Fees Table */}
        <div className="card">
          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Roll No</th>
                  <th>Amount</th>
                  <th>Description</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Payment Method</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {fees.map(fee => (
                  <tr key={fee.id}>
                    <td>{fee.studentName}</td>
                    <td>{fee.rollNo}</td>
                    <td>${fee.amount}</td>
                    <td>{fee.description}</td>
                    <td>{fee.date}</td>
                    <td><span className={`status ${fee.status}`}>{fee.status.charAt(0).toUpperCase() + fee.status.slice(1)}</span></td>
                    <td>{fee.paymentMethod}</td>
                    <td>
                      <button className="btn-small view-btn">
                        <i className="fas fa-eye"></i>
                      </button>
                      <button className="btn-small edit-btn" onClick={() => openModal(fee)}>
                        <i className="fas fa-edit"></i>
                      </button>
                      <button className="btn-small receipt-btn">
                        <i className="fas fa-receipt"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        <div className="pagination">
          <button className="btn btn-secondary">Previous</button>
          <span className="page-info">Page 1 of 5</span>
          <button className="btn btn-secondary">Next</button>
        </div>
      </div>

      {/* Add/Edit Fee Modal */}
      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <span className="close" onClick={closeModal}>&times;</span>
            <h2>{editingFee ? 'Edit Fee Record' : 'Add New Fee Record'}</h2>
            <form>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="studentSelect"><i className="fas fa-user"></i> Select Student</label>
                  <select id="studentSelect" name="studentId" required>
                    <option value="">Choose a student</option>
                    <option value="1">John Doe (STU001)</option>
                    <option value="2">Jane Smith (STU002)</option>
                    <option value="3">Mike Johnson (STU003)</option>
                    <option value="4">Sarah Wilson (STU004)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="feeAmount"><i className="fas fa-dollar-sign"></i> Amount</label>
                  <input type="number" id="feeAmount" name="amount" min="0" step="0.01" defaultValue={editingFee ? editingFee.amount : ''} required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="feeDescription"><i className="fas fa-file-alt"></i> Description</label>
                  <input type="text" id="feeDescription" name="description" defaultValue={editingFee ? editingFee.description : ''} required />
                </div>
                <div className="form-group">
                  <label htmlFor="feeDate"><i className="fas fa-calendar"></i> Date</label>
                  <input type="date" id="feeDate" name="date" defaultValue={editingFee ? editingFee.date : ''} required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="feeStatus"><i className="fas fa-toggle-on"></i> Status</label>
                  <select id="feeStatus" name="status" defaultValue={editingFee ? editingFee.status : 'pending'} required>
                    <option value="paid">Paid</option>
                    <option value="pending">Pending</option>
                    <option value="overdue">Overdue</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="paymentMethod"><i className="fas fa-credit-card"></i> Payment Method</label>
                  <select id="paymentMethod" name="paymentMethod" defaultValue={editingFee ? editingFee.paymentMethod : 'cash'} required>
                    <option value="cash">Cash</option>
                    <option value="bank">Bank Transfer</option>
                    <option value="credit">Credit Card</option>
                    <option value="debit">Debit Card</option>
                    <option value="online">Online Payment</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="feeNotes"><i className="fas fa-sticky-note"></i> Notes</label>
                <textarea id="feeNotes" name="notes" rows={3}></textarea>
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary">Save Fee Record</button>
                <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default FeesPage;
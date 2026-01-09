import React, { useState } from 'react';
import '../App.css';

const StudentsPage: React.FC = () => {
  const [students] = useState([
    { id: 1, rollNo: 'STU001', name: 'John Doe', email: 'john@example.com', course: 'Computer Science', phone: '+1 (555) 123-4567', status: 'active' },
    { id: 2, rollNo: 'STU002', name: 'Jane Smith', email: 'jane@example.com', course: 'Mathematics', phone: '+1 (555) 234-5678', status: 'active' },
    { id: 3, rollNo: 'STU003', name: 'Mike Johnson', email: 'mike@example.com', course: 'Physics', phone: '+1 (555) 345-6789', status: 'inactive' },
    { id: 4, rollNo: 'STU004', name: 'Sarah Wilson', email: 'sarah@example.com', course: 'Chemistry', phone: '+1 (555) 456-7890', status: 'active' }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState<any>(null);

  const openModal = (student: any = null) => {
    setEditingStudent(student);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingStudent(null);
  };

  return (
    <div className="students-content">
      <div className="container">
        <div className="page-header">
          <h1><i className="fas fa-users"></i> Student Management</h1>
          <button className="btn btn-primary" onClick={() => openModal()}>
            <i className="fas fa-plus"></i> Add Student
          </button>
        </div>

        {/* Search and Filter */}
        <div className="search-filter-section">
          <div className="search-box">
            <input type="text" placeholder="Search students..." />
            <i className="fas fa-search"></i>
          </div>
          <div className="filter-options">
            <select>
              <option value="">All Courses</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Mathematics">Mathematics</option>
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
            </select>
            <select>
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        {/* Students Table */}
        <div className="card">
          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Roll No</th>
                  <th>Student Name</th>
                  <th>Email</th>
                  <th>Course</th>
                  <th>Phone</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map(student => (
                  <tr key={student.id}>
                    <td>{student.rollNo}</td>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.course}</td>
                    <td>{student.phone}</td>
                    <td><span className={`status ${student.status}`}>{student.status.charAt(0).toUpperCase() + student.status.slice(1)}</span></td>
                    <td>
                      <button className="btn-small edit-btn" onClick={() => openModal(student)}>
                        <i className="fas fa-edit"></i>
                      </button>
                      <button className="btn-small view-btn">
                        <i className="fas fa-eye"></i>
                      </button>
                      <button className="btn-small delete-btn">
                        <i className="fas fa-trash"></i>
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
          <span className="page-info">Page 1 of 4</span>
          <button className="btn btn-secondary">Next</button>
        </div>
      </div>

      {/* Add/Edit Student Modal */}
      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <span className="close" onClick={closeModal}>&times;</span>
            <h2>{editingStudent ? 'Edit Student' : 'Add New Student'}</h2>
            <form>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="rollNo"><i className="fas fa-id-card"></i> Roll Number</label>
                  <input type="text" id="rollNo" name="rollNo" defaultValue={editingStudent ? editingStudent.rollNo : ''} required />
                </div>
                <div className="form-group">
                  <label htmlFor="studentName"><i className="fas fa-user"></i> Full Name</label>
                  <input type="text" id="studentName" name="studentName" defaultValue={editingStudent ? editingStudent.name : ''} required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email"><i className="fas fa-envelope"></i> Email</label>
                  <input type="email" id="email" name="email" defaultValue={editingStudent ? editingStudent.email : ''} required />
                </div>
                <div className="form-group">
                  <label htmlFor="phone"><i className="fas fa-phone"></i> Phone</label>
                  <input type="tel" id="phone" name="phone" defaultValue={editingStudent ? editingStudent.phone : ''} required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="course"><i className="fas fa-graduation-cap"></i> Course</label>
                  <select id="course" name="course" defaultValue={editingStudent ? editingStudent.course : ''} required>
                    <option value="">Select Course</option>
                    <option value="Computer Science">Computer Science</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="Physics">Physics</option>
                    <option value="Chemistry">Chemistry</option>
                    <option value="Biology">Biology</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="status"><i className="fas fa-toggle-on"></i> Status</label>
                  <select id="status" name="status" defaultValue={editingStudent ? editingStudent.status : 'active'} required>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="address"><i className="fas fa-home"></i> Address</label>
                <textarea id="address" name="address" rows={3}></textarea>
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary">Save Student</button>
                <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentsPage;
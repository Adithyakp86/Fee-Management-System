import React from 'react';
import '../App.css';

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: any) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <h2 onClick={() => setCurrentPage('home')}>
            <i className="fas fa-university"></i> Fee Management System
          </h2>
        </div>
        <nav className="nav-menu">
          <ul>
            <li>
              <a 
                href="#home" 
                className={currentPage === 'home' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); setCurrentPage('home'); }}
              >
                <i className="fas fa-home"></i> Home
              </a>
            </li>
            <li>
              <a 
                href="#dashboard" 
                className={currentPage === 'dashboard' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); setCurrentPage('dashboard'); }}
              >
                <i className="fas fa-tachometer-alt"></i> Dashboard
              </a>
            </li>
            <li>
              <a 
                href="#students" 
                className={currentPage === 'students' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); setCurrentPage('students'); }}
              >
                <i className="fas fa-users"></i> Students
              </a>
            </li>
            <li>
              <a 
                href="#fees" 
                className={currentPage === 'fees' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); setCurrentPage('fees'); }}
              >
                <i className="fas fa-money-bill-wave"></i> Fees
              </a>
            </li>
            <li>
              <a 
                href="#reports" 
                className={currentPage === 'reports' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); setCurrentPage('reports'); }}
              >
                <i className="fas fa-chart-bar"></i> Reports
              </a>
            </li>
            <li>
              <a 
                href="#settings" 
                className={currentPage === 'settings' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); setCurrentPage('settings'); }}
              >
                <i className="fas fa-cog"></i> Settings
              </a>
            </li>
            <li>
              <a 
                href="#login" 
                className={`btn-login ${currentPage === 'login' ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); setCurrentPage('login'); }}
              >
                <i className="fas fa-sign-in-alt"></i> Login
              </a>
            </li>
          </ul>
        </nav>
        <div className="mobile-menu-btn">
          <i className="fas fa-bars"></i>
        </div>
      </div>
    </header>
  );
};

export default Header;
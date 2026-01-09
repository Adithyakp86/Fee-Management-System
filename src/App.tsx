import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'dashboard' | 'students' | 'fees' | 'reports' | 'settings' | 'login' | 'register'>('home');

  return (
    <div className="App">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {currentPage === 'home' && <Hero />}
      {(currentPage === 'dashboard' || currentPage === 'students' || 
        currentPage === 'fees' || currentPage === 'reports' || 
        currentPage === 'settings') && <Dashboard page={currentPage} />}
      {(currentPage === 'login' || currentPage === 'register') && <Hero />}
      <Footer />
    </div>
  );
}

export default App;

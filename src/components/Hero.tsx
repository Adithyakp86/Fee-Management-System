import React from 'react';
import '../App.css';

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="container">
        <h1>Professional Fee Management System</h1>
        <p>Streamline your educational institution's financial operations with our comprehensive fee management solution</p>
        <div className="hero-buttons">
          <button className="btn btn-primary" onClick={() => (window as any).location.hash = '#login'}>
            <i className="fas fa-sign-in-alt"></i> Get Started
          </button>
          <button className="btn btn-secondary" onClick={() => (window as any).location.hash = '#features'}>
            <i className="fas fa-info-circle"></i> Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
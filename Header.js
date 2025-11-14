import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            <i className="fas fa-graduation-cap"></i>
            <h1>Student Toolkit</h1>
          </Link>
        </div>
        <div className="user-info">
          <span className="welcome-text">Welcome back, Student!</span>
          <div className="user-avatar">
            <i className="fas fa-user"></i>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
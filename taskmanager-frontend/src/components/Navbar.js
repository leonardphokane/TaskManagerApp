import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; // 👈 Import the CSS file

export default function Navbar({ auth, setAuth }) {
  const handleLogout = () => {
    localStorage.removeItem('token');
    setAuth(false);
  };

  return (
    <nav>
      <Link to="/" className="nav-link">Login</Link>
      <Link to="/register" className="nav-link">Register</Link>
      {auth && (
        <>
          <Link to="/tasks" className="nav-link">Tasks</Link>
          <Link to="/profile" className="nav-link">Profile</Link> {/* 👈 New Profile link */}
          <button className="nav-button" onClick={handleLogout}>Logout</button>
        </>
      )}
    </nav>
  );
}

// src/components/Navbar.jsx
import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom'; // Import useNavigate
import { useAuth } from '../context/AuthContext'; // Import useAuth hook
import './Navbar.css';
import FuriousOneLogo from '../assets/furiousone_logo.png';

// Import Font Awesome components and icons
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInstagram, faTwitter, faYoutube, faFacebook } from '@fortawesome/free-brands-svg-icons';
import { faUser, faBars, faSignOutAlt, faUserPlus } from '@fortawesome/free-solid-svg-icons'; // Added faSignOutAlt, faUserPlus for logout/register icons

function Navbar() {
  const { isAuthenticated, user, logout } = useAuth(); // Use the auth context
  const navigate = useNavigate(); // Hook for programmatic navigation

  const handleLogout = () => {
    logout(); // Call the logout function from AuthContext
    navigate('/login'); // Redirect to login page after logout
  };

  return (
    <header className="main-navbar">
      <div className="navbar-top-bar">
        <div className="logo-container">
          <Link to="/">
            <img src={FuriousOneLogo} alt="Furious1 Logo" className="app-logo" />
          </Link>
        </div>
        
        <div className="navbar-utility">
          {/* Social Media Links */}
          <div className="social-links">
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faInstagram} />
            </a>
            <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faTwitter} />
            </a>
            <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faYoutube} />
            </a>
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faFacebook} />
            </a>
          </div>

          {/* Login/Logout/Register & More Menu */}
          <div className="user-auth">
            {isAuthenticated ? (
              // If logged in, show user info, Dashboard, and Logout button
              <>
                <NavLink to="/dashboard" className="user-info-link">
                  <FontAwesomeIcon icon={faUser} className="user-icon" />
                  <span>Welcome, {user.username}</span>
                </NavLink>
                <button onClick={handleLogout} className="logout-btn">
                  <FontAwesomeIcon icon={faSignOutAlt} className="logout-icon" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              // If not logged in, show Login and Register buttons
              <>
                <Link to="/login" className="login-btn">
                  <FontAwesomeIcon icon={faUser} className="user-icon" />
                  <span>Login</span>
                </Link>
                {/* CORRECTED: className for Register button is now consistently "login-btn" */}
                <Link to="/register" className="login-btn">
                  <FontAwesomeIcon icon={faUserPlus} className="user-icon" />
                  <span>Register</span>
                </Link>
              </>
            )}
            
            <div className="menu-icon-container">
              <FontAwesomeIcon icon={faBars} className="menu-icon" />
            </div>
          </div>
        </div>
      </div>

      <nav className="main-nav">
        <ul>
          <li><NavLink to="/drivers" className={({isActive}) => isActive ? "active" : ""}>Drivers</NavLink></li>
          <li><NavLink to="/constructors" className={({isActive}) => isActive ? "active" : ""}>Constructors</NavLink></li>
          <li><NavLink to="/circuits" className={({isActive}) => isActive ? "active" : ""}>Circuits</NavLink></li>
          <li><NavLink to="/fixtures" className={({isActive}) => isActive ? "active" : ""}>Fixtures</NavLink></li>
          <li><NavLink to="/standings" className={({isActive}) => isActive ? "active" : ""}>Standings</NavLink></li>
          <li><NavLink to="/history" className={({isActive}) => isActive ? "active" : ""}>History</NavLink></li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
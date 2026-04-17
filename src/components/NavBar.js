import React from 'react';
import { NavLink } from 'react-router-dom';

export default function NavBar(props) {
  const linkStyle = ({ isActive }) => ({
    opacity: isActive ? 1 : 0.6
  });

  return (
    <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}>
      <div className="container-fluid">
        <NavLink className="navbar-brand" to="/">NewsMonkey</NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/" style={linkStyle}>
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/about" style={linkStyle}>
                About
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/contact" style={linkStyle}>
                Contact
              </NavLink>
            </li>
          </ul>

          <div className={`form-check form-switch text-${props.mode === 'light' ? 'dark' : 'light'}`}>
            <input
              className="form-check-input"
              type="checkbox"
              onClick={props.toggleMode}
            />
            <label className="form-check-label">
              Dark Mode
            </label>
          </div>
        </div>
      </div>
    </nav>
  );
}
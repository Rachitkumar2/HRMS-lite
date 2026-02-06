import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaUserTie } from 'react-icons/fa';

const Navbar = () => {
    const location = useLocation();

    return (
        <nav className="navbar">
            <div className="container navbar-content">
                <Link to="/" className="logo">
                    <FaUserTie /> HRMS Lite
                </Link>
                <div className="nav-links">
                    <Link
                        to="/"
                        className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
                    >
                        Employees
                    </Link>
                    <Link
                        to="/dashboard"
                        className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}
                    >
                        Dashboard
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

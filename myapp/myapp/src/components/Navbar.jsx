import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Navbar.css'; // Ensure you have this file for custom styles

const Navbar = () => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const stored = localStorage.getItem('user');
        setUser(stored ? JSON.parse(stored) : null);
    }, [location.pathname]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('cart');
        setUser(null);
        navigate('/login');
    };

    const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

    return (
        <div>
            <nav className="navbar navbar-expand-lg navbar-dark bg-transparent">
                <div className="container-fluid">
                    {/* Brand Logo */}
                    <Link to="/" className="navbar-brand royal-brand">E-Agri</Link>

                    {/* Toggler Button */}
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav"
                        aria-controls="navbarNav"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    {/* Navbar Links and Search Bar */}
                    {!isAuthPage && (
                        <div className="collapse navbar-collapse" id="navbarNav">
                            <ul className="navbar-nav ms-auto">
                                <li className="nav-item">
                                    <Link to="/" className="nav-link royal-link">Home</Link>
                                </li>
                                <li className="nav-item">
                                    <Link to="/products" className="nav-link royal-link">Products</Link>
                                </li>
                                <li className="nav-item">
                                    <Link to="/pesticides" className="nav-link royal-link">Pesticides</Link>
                                </li>
                                <li className="nav-item">
                                    <Link to="/disease-identification" className="nav-link royal-link">Disease ID</Link>
                                </li>
                                <li className="nav-item">
                                    <Link to="/cart" className="nav-link royal-link">Add to Cart</Link>
                                </li>
                                {user && (
                                    <>
                                        <li className="nav-item">
                                            <Link to="/orders" className="nav-link royal-link">My Orders</Link>
                                        </li>
                                        {user.role === 'admin' && (
                                            <li className="nav-item">
                                                <Link to="/userData" className="nav-link royal-link">User Data</Link>
                                            </li>
                                        )}
                                        <li className="nav-item">
                                            <button
                                                type="button"
                                                className="nav-link royal-link btn btn-link p-0 ms-2"
                                                onClick={handleLogout}
                                            >
                                                Logout
                                            </button>
                                        </li>
                                    </>
                                )}
                                {!user && (
                                    <>
                                        <li className="nav-item">
                                            <Link to="/register" className="nav-link royal-link">Register</Link>
                                        </li>
                                        <li className="nav-item">
                                            <Link to="/login" className="nav-link royal-link">Login</Link>
                                        </li>
                                    </>
                                )}
                                <li className="nav-item">
                                    <Link to="/img" className="nav-link royal-link">Image</Link>
                                </li>
                            </ul>

                            {/* Search Bar */}
                            <form className="d-flex ms-3">

                            </form>
                        </div>
                    )}
                </div>
            </nav>
        </div>
    );
};

export default Navbar;
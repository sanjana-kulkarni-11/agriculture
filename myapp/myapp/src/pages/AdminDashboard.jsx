import React from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const AdminDashboard = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user') || 'null');
  if (!user || user.role !== 'admin') {
    return (
      <div className="container mt-5 text-danger">
        Only admin users can access this page.
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h1 className="mb-4">Admin Dashboard</h1>
      <div className="row">
        <div className="col-md-4 mb-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body d-flex flex-column">
              <h5 className="card-title">Manage Users</h5>
              <p className="card-text" style={{ flexGrow: 1 }}>
                View and update registered users.
              </p>
              <button className="btn btn-primary mt-2" onClick={() => navigate('/userdata')}>
                Go to Users
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body d-flex flex-column">
              <h5 className="card-title">All Products</h5>
              <p className="card-text" style={{ flexGrow: 1 }}>
                Browse all listed products from farmers.
              </p>
              <button className="btn btn-success mt-2" onClick={() => navigate('/admin/products')}>
                View Products
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body d-flex flex-column">
              <h5 className="card-title">All Orders</h5>
              <p className="card-text" style={{ flexGrow: 1 }}>
                Review all orders placed on the platform.
              </p>
              <button className="btn btn-warning mt-2" onClick={() => navigate('/admin/orders')}>
                View Orders
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

import React from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const FarmerDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="container mt-5">
      <h1 className="mb-4">Farmer Portal</h1>
      <p className="text-muted mb-4">
        Manage your products and purchase crop protection inputs from one place.
      </p>
      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body d-flex flex-column">
              <h5 className="card-title">Sell Your Products</h5>
              <p className="card-text" style={{ flexGrow: 1 }}>
                Add and manage the crops or products you want to sell online.
              </p>
              <button className="btn btn-primary mt-2" onClick={() => navigate('/farmer/sell')}>
                Go to Sell Products
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-6 mb-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body d-flex flex-column">
              <h5 className="card-title">Buy Pesticides</h5>
              <p className="card-text" style={{ flexGrow: 1 }}>
                Browse and buy pesticides and crop protection products for your farm.
              </p>
              <button className="btn btn-success mt-2" onClick={() => navigate('/farmer/pesticides')}>
                Go to Pesticides
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmerDashboard;

import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const user = JSON.parse(localStorage.getItem('user') || 'null');

  useEffect(() => {
    if (!user) {
      setError('Please login to view your orders.');
      setLoading(false);
      return;
    }

    const fetchOrders = async () => {
      try {
        const res = await fetch(`http://localhost:9000/api/orders/user/${user.id}`);
        if (!res.ok) {
          throw new Error('Failed to fetch your orders');
        }
        const data = await res.json();
        setOrders(data || []);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) return <div className="container mt-5">Loading your orders...</div>;
  if (error) return <div className="container mt-5 text-danger">{error}</div>;

  return (
    <div className="container mt-5">
      <h1 className="mb-4">My Orders</h1>
      {orders.length === 0 ? (
        <p className="text-muted">You have not placed any orders yet.</p>
      ) : (
        orders.map((o) => (
          <div key={o._id} className="card mb-3 shadow-sm" style={{ backgroundColor: 'rgba(255,255,255,0.7)' }}>
            <div className="card-body">
              <h5 className="card-title">Order ID: {o._id}</h5>
              <p className="card-text mb-1">Total: <span style={{ color: '#2d5a3d', fontWeight: '600' }}>₹{o.total}</span></p>
              <p className="card-text mb-2">
                Placed at: {o.createdAt ? new Date(o.createdAt).toLocaleString() : ''}
              </p>
              <h6 className="mt-2">Items:</h6>
              <ul className="mb-0">
                {(o.items || []).map((it, idx) => (
                  <li key={idx}>
                    {it.name} - <span style={{ color: '#2d5a3d', fontWeight: '600' }}>₹{it.price}</span> x {it.quantity}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default MyOrders;

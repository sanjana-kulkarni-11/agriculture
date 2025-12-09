import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const user = JSON.parse(localStorage.getItem('user') || 'null');

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      setError('Only admin users can access this page.');
      setLoading(false);
      return;
    }

    const fetchProducts = async () => {
      try {
        const res = await fetch('http://localhost:9000/api/crops');
        if (!res.ok) {
          throw new Error('Failed to fetch products');
        }
        const data = await res.json();
        setProducts(data || []);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <div className="container mt-5">Loading products...</div>;
  if (error) return <div className="container mt-5 text-danger">{error}</div>;

  return (
    <div className="container mt-5">
      <h1 className="mb-4">All Products</h1>
      {products.filter((p) => p.image).length === 0 ? (
        <p className="text-muted">No products with images found.</p>
      ) : (
        <div className="row">
          {products
            .filter((p) => p.image)
            .map((p) => (
            <div key={p._id || p.id} className="col-md-4 mb-4">
              <div className="card h-100 shadow-sm">
                <img
                  src={p.image}
                  className="card-img-top"
                  alt={p.name}
                  style={{ height: '130px', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{p.name}</h5>
                  <p className="card-text" style={{ flexGrow: 1 }}>{p.description}</p>
                  <p className="card-text fw-bold">₹{p.price}</p>
                  {p.farmerId && (
                    <p className="card-text text-muted" style={{ fontSize: '0.85rem' }}>
                      Farmer ID: {p.farmerId}
                    </p>
                  )}
                </div>
              </div>
            </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default AdminProducts;

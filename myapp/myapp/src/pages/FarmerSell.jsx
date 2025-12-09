import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const FarmerSell = () => {
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
  });

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const user = JSON.parse(localStorage.getItem('user') || 'null');

  useEffect(() => {
    if (!user || user.role !== 'farmer') {
      setError('Only logged-in farmers can access this page.');
      setLoading(false);
      return;
    }

    const fetchProducts = async () => {
      try {
        const res = await fetch(`http://localhost:9000/api/crops/farmer/${user.id}`);
        if (!res.ok) {
          throw new Error('Failed to fetch your products');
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!form.name || !form.price) return;

    if (!user || user.role !== 'farmer') {
      alert('Please login as a farmer to add products.');
      return;
    }

    try {
      const res = await fetch('http://localhost:9000/api/crops', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          description: form.description,
          price: Number(form.price),
          farmerId: user.id,
          category: 'product',
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || 'Failed to add product');
      }

      const created = await res.json();
      setProducts((prev) => [...prev, created]);
      setForm({ name: '', description: '', price: '' });
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) {
    return <div className="container mt-5">Loading your products...</div>;
  }

  if (error) {
    return <div className="container mt-5 text-danger">{error}</div>;
  }

  return (
    <div className="container mt-5">
      <h1 className="mb-4">Sell Your Products</h1>
      <form className="mb-4" onSubmit={handleAddProduct}>
        <div className="mb-3">
          <label className="form-label">Product Name</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={form.name}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            className="form-control"
            name="description"
            rows="3"
            value={form.description}
            onChange={handleChange}
          ></textarea>
        </div>
        <div className="mb-3">
          <label className="form-label">Price (₹)</label>
          <input
            type="number"
            className="form-control"
            name="price"
            value={form.price}
            onChange={handleChange}
          />
        </div>
        <button type="submit" className="btn btn-primary">Add Product</button>
      </form>

      <h2 className="mb-3">Your Products</h2>
      {products.length === 0 ? (
        <p className="text-muted">No products added yet.</p>
      ) : (
        <div className="row">
          {products.map((p) => (
            <div key={p._id || p.id} className="col-md-4 mb-4">
              <div className="card h-100 shadow-sm" style={{ backgroundColor: 'rgba(255,255,255,0.7)' }}>
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{p.name}</h5>
                  <p className="card-text" style={{ flexGrow: 1 }}>{p.description}</p>
                  <p className="card-text fw-bold" style={{ color: '#2d5a3d' }}>₹{p.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FarmerSell;

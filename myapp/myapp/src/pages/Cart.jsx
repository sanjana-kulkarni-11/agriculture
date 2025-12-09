import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function Cart() {
    const [items, setItems] = useState([]);
    const [total, setTotal] = useState(0);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem('cart');
        const parsed = stored ? JSON.parse(stored) : [];
        setItems(parsed);
        const t = parsed.reduce((sum, it) => sum + (it.price || 0) * (it.quantity || 1), 0);
        setTotal(t);
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const user = JSON.parse(localStorage.getItem('user') || 'null');
        if (!user) {
            alert('Please login before completing payment.');
            return;
        }

        if (!items.length) {
            alert('Your cart is empty.');
            return;
        }

        try {
            setSubmitting(true);
            const body = {
                cart: items.map((it) => ({
                    productId: it.productId,
                    name: it.name,
                    price: it.price || 0,
                    quantity: it.quantity || 1,
                })),
                total,
                userId: user.id,
            };

            const res = await fetch('http://localhost:9000/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            });

            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                throw new Error(data.error || 'Failed to place order');
            }

            alert('Payment successful and order placed.');
            localStorage.removeItem('cart');
            setItems([]);
            setTotal(0);
        } catch (err) {
            alert(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    if (!items.length) {
        return (
            <div className="page-section" style={{ paddingTop: '100px', minHeight: '100vh' }}>
                <div className="container">
                    <h2 style={{ color: 'var(--text-heading)' }}>Your Cart</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Your cart is empty. Please add items from the Products page.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="container mt-5 mb-5">
            <h2 className="mb-4">Your Cart</h2>
            <div className="row">
                <div className="col-md-8">
                    {items.map((item, idx) => (
                        <div key={idx} className="card mb-3 shadow-sm" style={{ backgroundColor: 'rgba(255,255,255,0.7)' }}>
                            <div className="card-body d-flex justify-content-between align-items-center">
                                <div>
                                    <h5 className="card-title mb-1">{item.name}</h5>
                                    <p className="mb-0" style={{ color: '#2d5a3d', fontWeight: '600' }}>Price: ₹{item.price}</p>
                                    <p className="mb-0">Quantity: {item.quantity || 1}</p>
                                </div>
                                <div className="fw-bold" style={{ color: '#2d5a3d' }}>
                                    ₹{(item.price || 0) * (item.quantity || 1)}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="col-md-4">
                    <div className="card shadow-sm" style={{ backgroundColor: 'rgba(255,255,255,0.7)' }}>
                        <div className="card-body">
                            <h4>Payment Details</h4>
                            <p className="mb-1">Items: {items.length}</p>
                            <p className="mb-3 fw-bold" style={{ color: '#2d5a3d' }}>Total Amount: ₹{total}</p>
                            <hr />
                            <h5 className="mb-3">Enter Payment Information</h5>
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">Card Number</label>
                                    <input type="text" className="form-control" required />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Name on Card</label>
                                    <input type="text" className="form-control" required />
                                </div>
                                <div className="row">
                                    <div className="col-6 mb-3">
                                        <label className="form-label">Expiry</label>
                                        <input type="text" className="form-control" placeholder="MM/YY" required />
                                    </div>
                                    <div className="col-6 mb-3">
                                        <label className="form-label">CVV</label>
                                        <input type="password" className="form-control" required />
                                    </div>
                                </div>
                                <button type="submit" className="btn btn-success w-100 mt-2" disabled={submitting}>
                                    {submitting ? 'Processing...' : 'Pay Now'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Cart;

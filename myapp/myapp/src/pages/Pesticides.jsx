import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const Pesticides = () => {

  const pesticides = [
    {
      id: 1,
      name: 'Insect Killer X',
      description: 'Broad-spectrum pesticide for common crop pests.',
      price: 450,
      image: '/images/pesticide2.jpg',
    },
    {
      id: 2,
      name: 'Fungicide Shield',
      description: 'Protects crops from major fungal diseases.',
      price: 520,
      image: '/images/pesticide3.jpg',
    },
    {
      id: 3,
      name: 'Herbicide CleanField',
      description: 'Effective weed control for multiple crops.',
      price: 390,
      image: '/images/pestcide4.jpg',
    },
  ];

  const handleBuyNow = async (item) => {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (!user) {
      alert('Please login to buy pesticides.');
      return;
    }

    try {
      const body = {
        cart: [
          {
            productId: item.id,
            name: item.name,
            price: item.price,
            quantity: 1,
          },
        ],
        total: item.price,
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

      alert('Order placed successfully');
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Pesticides</h1>
      <p className="text-center text-muted mb-5">
        Buy trusted pesticides to protect your crops from insects, fungi, and weeds.
      </p>
      <div className="row">
        {pesticides.map((item) => (
          <div key={item.id} className="col-md-4 mb-4">
            <div
              className="card h-100 shadow-sm"
              style={{ backgroundColor: 'rgba(3,20,12,0.8)', color: '#f5f7f2' }}
            >
              <img
                src={item.image}
                className="card-img-top"
                alt={item.name}
                loading="lazy"
                style={{ height: '200px', objectFit: 'cover' }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title" style={{ color: '#f5f7f2' }}>{item.name}</h5>
                <p className="card-text" style={{ flexGrow: 1, color: '#e0f2f1' }}>
                  {item.description}
                </p>
                <p className="card-text fw-bold" style={{ color: '#e8f5e9' }}>₹{item.price}</p>
                <button
                  className="btn btn-success mt-2"
                  onClick={() => handleBuyNow(item)}
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pesticides;

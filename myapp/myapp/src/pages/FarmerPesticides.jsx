import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { usePexelsImages } from '../hooks/usePexelsImages';

const FarmerPesticides = () => {
  const { images: pesticideImages } = usePexelsImages('farmer spraying pesticide field', 6);

  const pesticides = [
    {
      id: 1,
      name: 'Insect Killer X',
      description: 'Broad-spectrum pesticide suitable for cotton and paddy.',
      price: 450,
      image: 'https://via.placeholder.com/400x250?text=Pesticide+1',
    },
    {
      id: 2,
      name: 'Fungicide Shield',
      description: 'Protects vegetables and fruits from major fungal diseases.',
      price: 520,
      image: 'https://via.placeholder.com/400x250?text=Pesticide+2',
    },
    {
      id: 3,
      name: 'Herbicide CleanField',
      description: 'Controls common weeds in wheat and maize fields.',
      price: 390,
      image: 'https://via.placeholder.com/400x250?text=Pesticide+3',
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
      <h1 className="text-center mb-4">Buy Pesticides for Your Farm</h1>
      <p className="text-center text-muted mb-5">
        Choose from a curated list of pesticides commonly used by farmers.
      </p>
      <div className="row">
        {pesticides.map((item) => (
          <div key={item.id} className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
              <img
                src={pesticideImages[item.id - 1] || item.image}
                className="card-img-top"
                alt={item.name}
                style={{ height: '200px', objectFit: 'cover' }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{item.name}</h5>
                <p className="card-text" style={{ flexGrow: 1 }}>{item.description}</p>
                <p className="card-text fw-bold">₹{item.price}</p>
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

export default FarmerPesticides;

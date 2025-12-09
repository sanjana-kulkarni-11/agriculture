import React, { useState, useEffect } from "react";

import './Home.css';
import { useNavigate } from "react-router-dom";

function Home() {

    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [weatherData, setWeatherData] = useState(null);
    const [weatherLoading, setWeatherLoading] = useState(true);
    const [weatherError, setWeatherError] = useState(null);

    const apiKey = "2f7412b4cbd6367f2f27147ff31289"; // Your API key

    const city = "London"; // Replace with your desired city
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const pesticideImages = [
        '/pesticides/pesticide-1.jpg',
        '/pesticides/pesticide-2.jpg',
        '/pesticides/pesticide-3.jpg',
    ];

    const fallbackImages = [
        'https://images.pexels.com/photos/158827/corn-field-agriculture-cob-158827.jpeg',
        'https://images.pexels.com/photos/265216/pexels-photo-265216.jpeg',
        'https://images.pexels.com/photos/219794/field-corn-farming-farm-219794.jpeg',
        'https://images.pexels.com/photos/159510/corn-maize-field-corn-field-159510.jpeg',
        'https://images.pexels.com/photos/220291/pexels-photo-220291.jpeg',
    ];

    const getProductImage = (product, index) => {
        if (product.category === 'Pesticide') {
            return pesticideImages[index % pesticideImages.length];
        }
        if (product.image) {
            return product.image;
        }
        return fallbackImages[index % fallbackImages.length];
    };

    const handleBuyNow = (product) => {
        const user = JSON.parse(localStorage.getItem('user') || 'null');
        if (!user) {
            alert('Please login to buy products.');
            return;
        }

        const stored = localStorage.getItem('cart');
        const existing = stored ? JSON.parse(stored) : [];
        const newItem = {
            productId: product._id || product.id,
            name: product.name,
            price: product.price || 0,
            quantity: 1,
        };
        const updated = [...existing, newItem];
        localStorage.setItem('cart', JSON.stringify(updated));
        navigate('/cart');
    };

    useEffect(() => {
        const stored = localStorage.getItem('user');
        setUser(stored ? JSON.parse(stored) : null);

        // Manual product data for Home page (first 6 products for featured section)
        const featuredProducts = [
            {
                id: 1,
                name: "Premium Basmati Rice Seeds",
                description: "High-quality aromatic basmati rice seeds with excellent yield potential and disease resistance.",
                price: 450,
                category: "Seeds",
                image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400"
            },
            {
                id: 2,
                name: "Hybrid Wheat Seeds (HD-2967)",
                description: "High-yielding wheat variety suitable for irrigated conditions with rust resistance.",
                price: 380,
                category: "Seeds",
                image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400"
            },
            {
                id: 3,
                name: "Sweet Corn Seeds F1 Hybrid",
                description: "Premium sweet corn hybrid with excellent taste and uniform cob development.",
                price: 520,
                category: "Seeds",
                image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400"
            },
            {
                id: 4,
                name: "Tomato Seeds - Determinate Variety",
                description: "High-yielding determinate tomato variety perfect for commercial cultivation.",
                price: 680,
                category: "Seeds",
                image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400"
            },
            {
                id: 5,
                name: "Organic NPK Fertilizer (10-26-26)",
                description: "Balanced organic fertilizer for all crops with slow-release nutrients.",
                price: 850,
                category: "Fertilizer",
                image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400"
            },
            {
                id: 6,
                name: "Drip Irrigation Kit (1 Acre)",
                description: "Complete drip irrigation system for water-efficient farming.",
                price: 12500,
                category: "Equipment",
                image: "https://images.unsplash.com/photo-1574263867128-a3d5c1b1deae?w=400"
            }
        ];

        const fetchProducts = async () => {
            try {
                const response = await fetch("http://localhost:9000/api/crops");
                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }
                const data = await response.json();
                // Use backend data if available, otherwise use featured products
                setProducts(data && data.length > 0 ? data.slice(0, 6) : featuredProducts);
                setLoading(false);
            } catch (error) {
                // If backend fails, use featured products
                console.log('Backend not available, using featured products');
                setProducts(featuredProducts);
                setLoading(false);
            }
        };

        const fetchWeather = async () => {
            try {
                const response = await fetch(apiUrl);
                if (!response.ok) {
                    throw new Error("Failed to fetch weather data");
                }
                const data = await response.json();
                setWeatherData(data);
                setWeatherLoading(false);
            } catch (error) {
                setWeatherError(error.message);
                setWeatherLoading(false);
            }
        };

        fetchProducts();
        fetchWeather();
    }, [apiUrl]);

    if (loading) {
        return <div className="loading">Loading products...</div>;
    }

    if (error) {
        return <div className="error">Error: {error}</div>;
    }

    return (
        <div className="home-page">

            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-overlay" />
                <div className="hero-inner">
                    <div className="hero-copy">
                        <p className="hero-eyebrow">Smart farming platform</p>
                        <h1 className="hero-title">
                            Shaping the future of
                            <span className="hero-highlight"> fresh produce</span>
                        </h1>
                        <p className="hero-subtitle">
                            AI-driven insights, market visibility, and crop health tools to help you
                            grow, protect, and sell your produce with confidence.
                        </p>
                        <div className="hero-cta-row">
                            <button
                                className="hero-cta-btn"
                                type="button"
                                onClick={() => navigate('/products')}
                            >
                                Explore products
                            </button>
                            <button
                                className="hero-secondary-btn"
                                type="button"
                                onClick={() => navigate('/disease-identification')}
                            >
                                Disease ID tools
                            </button>
                        </div>
                    </div>
                    <div className="hero-stats">
                        <div className="hero-stat-card" aria-hidden="true">
                            <span className="hero-stat-label">Yield overview</span>
                            <span className="hero-stat-value">+28%</span>
                            <span className="hero-stat-footnote">with optimized inputs</span>
                        </div>
                        <div className="hero-stat-card" aria-hidden="true">
                            <span className="hero-stat-label">Weather-ready acres</span>
                            <span className="hero-stat-value">12k+</span>
                            <span className="hero-stat-footnote">monitored in real-time</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Agricultural Features Section */}
            <section className="features-section">
                <h2 className="section-title">Agricultural Features</h2>

                {/* Feature 1 - Crop Selection */}
                <div className="feature-item">
                    <img src="https://cdn.pixabay.com/photo/2024/03/22/08/06/ai-generated-8649193_1280.jpg" alt="Crop Selection" className="feature-image" />
                    <div className="feature-content">
                        <h3>Crop Selection</h3>
                        <p>
                            Crop selection refers to the process of choosing the most suitable crop or crops to plant on a specific piece of land, taking into account various factors.
                        </p>
                        <button className="read-more-btn" onClick={() => navigate('/CropSelection')}>
                            Read More
                        </button>
                    </div>
                </div>

                {/* Feature 2 - Soil Management */}
                <div className="feature-item">
                    <div className="feature-content">
                        <h3>Soil Management</h3>
                        <p>
                            Soil management refers to the practices and techniques used to maintain and improve the health, fertility, and productivity of soils.
                        </p>
                        <button className="read-more-btn" onClick={() => navigate('/SoilManagement')}>
                            Read More
                        </button>
                    </div>
                    <img src="https://cdn.pixabay.com/photo/2024/08/21/17/19/ai-generated-8986916_1280.jpg" alt="Soil Management" className="feature-image" />
                </div>

                {/* Feature 3 - Disease Identification */}
                <div className="feature-item">
                    <img src="https://cdn.pixabay.com/photo/2024/06/26/12/00/ai-generated-8854870_1280.png" alt="Disease Identification" className="feature-image" />
                    <div className="feature-content">
                        <h3>Disease Identification</h3>
                        <p>
                            Identify and manage crop diseases effectively with our advanced tools and resources.
                        </p>
                        <button className="read-more-btn" onClick={() => navigate('/disease-identification')}>
                            Read More
                        </button>
                    </div>
                </div>

                {/* Feature 4 - Government Schemes */}
                <div className="feature-item">
                    <div className="feature-content">
                        <h3>Government Schemes</h3>
                        <p>
                            Explore government schemes and subsidies available for farmers to support agricultural practices.
                        </p>
                        <button className="read-more-btn" onClick={() => navigate('/GovernmentSchemes')}>
                            Read More
                        </button>
                    </div>
                    <img src="https://images.nationalgeographic.org/image/upload/v1638892233/EducationHub/photos/crops-growing-in-thailand.jpg" alt="Government Schemes" className="feature-image" />
                </div>
            </section>

            {/* Product Cards Section - ecommerce style */}
            <section className="page-section">
                <div className="container">
                    <h2 className="section-title">Featured Products</h2>
                    {loading ? (
                        <div className="text-center text-light mt-3">Loading products...</div>
                    ) : error ? (
                        <div className="text-center text-danger mt-3">{error}</div>
                    ) : (
                        <div className="row g-4 justify-content-center mt-3">
                            {products
                                .map((product, index) => (
                                <div
                                    key={product._id || product.id}
                                    className="col-12 col-sm-6 col-lg-4 d-flex"
                                >
                                    <div className="card h-100 shadow-sm w-100 border-0" style={{ backgroundColor: 'rgba(3,20,12,0.7)', color: '#f5f7f2' }}>
                                        <img
                                            src={getProductImage(product, index)}
                                            className="card-img-top"
                                            alt={product.name}
                                            style={{ height: '180px', objectFit: 'cover' }}
                                        />

                                        <div className="card-body d-flex flex-column">
                                            {product.category && (
                                                <span className="badge bg-success mb-2" style={{ alignSelf: 'flex-start' }}>
                                                    {product.category}
                                                </span>
                                            )}

                                            <h5 className="card-title mb-2">{product.name}</h5>
                                            <p
                                                className="card-text text-muted"
                                                style={{ flexGrow: 1, fontSize: '0.9rem' }}
                                            >
                                                {product.description}
                                            </p>

                                            {product.price !== undefined && (
                                                <p className="card-text fw-bold mb-2" style={{ fontSize: '1.05rem', color: '#2d5a3d' }}>
                                                    ₹{product.price}
                                                </p>
                                            )}
                                            <button
                                                className="btn btn-success mt-1 w-100"
                                                onClick={() => handleBuyNow(product)}
                                            >
                                                Buy Now
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Footer Section */}
            <footer className="footer  text-white mt-5 w-100">
                <div className="container py-5">
                    <div className="row">
                        <div className="col-md-4">
                            <h5>About Us</h5>
                            <p>We are dedicated to providing the best products and services to help you achieve your goals.</p>
                        </div>
                        <div className="col-md-4">
                            <h5>Quick Links</h5>
                            <ul className="list-unstyled">
                                <li><a href="#" className="text-white">Home</a></li>
                                <li><a href="#" className="text-white">Products</a></li>
                                <li><a href="#" className="text-white">Contact</a></li>
                            </ul>
                        </div>
                        <div className="col-md-4">
                            <h5>Contact Us</h5>
                            <ul className="list-unstyled">
                                <li>Email: info@example.com</li>
                                <li>Phone: +123 456 7890</li>
                                <li>Address: 123 Main St, City, Country</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="text-center py-3 bg-black">
                    <p className="mb-0">&copy; 2025 E-Agri. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}

export default Home;
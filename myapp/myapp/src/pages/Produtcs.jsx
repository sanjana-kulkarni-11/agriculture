import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Local images served from public/images
  const productImages = [
    '/images/product1.jpg',
    '/images/product2.jpg',
    '/images/product3.jpg',
    '/images/product4.jpg',
    '/images/product5.jpg',
    '/images/product6.jpg',
    '/images/product8.jpg',
  ];

  const fallbackImages = [
    '/images/product1.jpg',
    '/images/product2.jpg',
    '/images/product3.jpg',
    '/images/product4.jpg',
    '/images/product5.jpg',
  ];

  const pesticideImages = [
    '/images/pesticide2.jpg',
    '/images/pesticide3.jpg',
    '/images/pesticide4.jpg',
  ];

  const getProductImage = (product, index) => {
    // Always resolve from local images folder, cycling if needed
    if (product.category === 'Pesticide') {
      return pesticideImages[index % pesticideImages.length];
    }
    return productImages[index % productImages.length];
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

  // Manual product data - 30 agricultural products
  const manualProducts = [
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
      name: "Potato Seed Tubers",
      description: "Certified disease-free potato seed tubers with high starch content.",
      price: 320,
      category: "Seeds",
      image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400"
    },
    {
      id: 6,
      name: "Organic NPK Fertilizer (10-26-26)",
      description: "Balanced organic fertilizer for all crops with slow-release nutrients.",
      price: 850,
      category: "Fertilizer",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400"
    },
    {
      id: 7,
      name: "Urea Fertilizer (46% Nitrogen)",
      description: "High-grade urea fertilizer for nitrogen supplementation in crops.",
      price: 720,
      category: "Fertilizer",
      image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400"
    },
    {
      id: 8,
      name: "Phosphate Rich Organic Manure",
      description: "Organic phosphate fertilizer derived from rock phosphate and compost.",
      price: 650,
      category: "Fertilizer",
      image: "https://images.unsplash.com/photo-1574263867128-a3d5c1b1deae?w=400"
    },
    {
      id: 9,
      name: "Potash Fertilizer (Muriate of Potash)",
      description: "High-quality potassium chloride for improved fruit quality and disease resistance.",
      price: 780,
      category: "Fertilizer",
      image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400"
    },
    {
      id: 10,
      name: "Bio-Organic Compost",
      description: "Enriched organic compost with beneficial microorganisms for soil health.",
      price: 420,
      category: "Fertilizer",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400"
    },
    {
      id: 11,
      name: "Systemic Insecticide (Imidacloprid)",
      description: "Effective systemic insecticide for sucking pests and soil insects.",
      price: 950,
      category: "Pesticide",
      image: ""
    },
    {
      id: 12,
      name: "Fungicide Spray (Mancozeb 75% WP)",
      description: "Broad-spectrum fungicide for prevention and control of fungal diseases.",
      price: 680,
      category: "Pesticide",
      image: ""
    },
    {
      id: 13,
      name: "Herbicide (Glyphosate 41% SL)",
      description: "Non-selective herbicide for effective weed control in various crops.",
      price: 820,
      category: "Pesticide",
      image: ""
    },
    {
      id: 14,
      name: "Organic Neem Oil Pesticide",
      description: "Natural neem-based pesticide for organic farming and pest management.",
      price: 580,
      category: "Pesticide",
      image: ""
    },
    {
      id: 15,
      name: "Drip Irrigation Kit (1 Acre)",
      description: "Complete drip irrigation system for water-efficient farming.",
      price: 12500,
      category: "Equipment",
      image: "https://images.unsplash.com/photo-1574263867128-a3d5c1b1deae?w=400"
    },
    {
      id: 16,
      name: "Solar Water Pump (3HP)",
      description: "Energy-efficient solar-powered water pump for irrigation needs.",
      price: 45000,
      category: "Equipment",
      image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=400"
    },
    {
      id: 17,
      name: "Rotary Tiller Attachment",
      description: "Heavy-duty rotary tiller for soil preparation and cultivation.",
      price: 18500,
      category: "Equipment",
      image: "https://images.unsplash.com/photo-1574263867128-a3d5c1b1deae?w=400"
    },
    {
      id: 18,
      name: "Greenhouse Shade Net (50%)",
      description: "UV-stabilized shade net for greenhouse and nursery applications.",
      price: 2800,
      category: "Equipment",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400"
    },
    {
      id: 19,
      name: "Carrot Seeds (Nantes Variety)",
      description: "Premium carrot seeds with excellent root development and sweet taste.",
      price: 420,
      category: "Seeds",
      image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=400"
    },
    {
      id: 20,
      name: "Cabbage Seeds (Golden Acre)",
      description: "Early maturing cabbage variety with compact heads and good storage quality.",
      price: 380,
      category: "Seeds",
      image: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=400"
    },
    {
      id: 21,
      name: "Onion Seeds (Red Creole)",
      description: "High-yielding red onion variety with good keeping quality and pungency.",
      price: 650,
      category: "Seeds",
      image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400"
    },
    {
      id: 22,
      name: "Cucumber Seeds (Hybrid)",
      description: "Disease-resistant cucumber hybrid with uniform fruit size and shape.",
      price: 580,
      category: "Seeds",
      image: "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?w=400"
    },
    {
      id: 23,
      name: "Spinach Seeds (All Season)",
      description: "Heat-tolerant spinach variety suitable for year-round cultivation.",
      price: 320,
      category: "Seeds",
      image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400"
    },
    {
      id: 24,
      name: "Micronutrient Fertilizer Mix",
      description: "Complete micronutrient blend with zinc, iron, manganese, and boron.",
      price: 920,
      category: "Fertilizer",
      image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400"
    },
    {
      id: 25,
      name: "Liquid Seaweed Fertilizer",
      description: "Organic liquid fertilizer derived from seaweed extract for plant growth.",
      price: 750,
      category: "Fertilizer",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400"
    },
    {
      id: 26,
      name: "Biological Pest Control (Trichoderma)",
      description: "Beneficial fungus for biological control of soil-borne plant diseases.",
      price: 480,
      category: "Pesticide",
      image: ""
    },
    {
      id: 27,
      name: "Mulching Film (Black Plastic)",
      description: "Agricultural mulching film for weed control and moisture retention.",
      price: 1200,
      category: "Equipment",
      image: "https://images.unsplash.com/photo-1574263867128-a3d5c1b1deae?w=400"
    },
    {
      id: 28,
      name: "Soil pH Testing Kit",
      description: "Digital soil pH meter for accurate soil acidity measurement.",
      price: 2500,
      category: "Equipment",
      image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=400"
    },
    {
      id: 29,
      name: "Organic Vermicompost",
      description: "Premium quality vermicompost rich in nutrients and beneficial microbes.",
      price: 350,
      category: "Fertilizer",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400"
    },
    {
      id: 30,
      name: "Cotton Seeds (Bt Hybrid)",
      description: "Genetically modified cotton seeds with built-in pest resistance.",
      price: 1200,
      category: "Seeds",
      image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400"
    },
    {
      id: 31,
      name: "Sunflower Seeds (Hybrid)",
      description: "High oil content sunflower seeds suitable for commercial oil production.",
      price: 480,
      category: "Seeds",
      image: "https://images.unsplash.com/photo-1597848212624-e593c83edd75?w=400"
    },
    {
      id: 32,
      name: "Mustard Seeds (Pusa Bold)",
      description: "High-yielding mustard variety with good oil content and disease resistance.",
      price: 420,
      category: "Seeds",
      image: "https://images.unsplash.com/photo-1574263867128-a3d5c1b1deae?w=400"
    },
    {
      id: 33,
      name: "Soybean Seeds (JS-335)",
      description: "Premium soybean variety with high protein content and yield potential.",
      price: 680,
      category: "Seeds",
      image: "https://images.unsplash.com/photo-1574263867128-a3d5c1b1deae?w=400"
    },
    {
      id: 34,
      name: "Groundnut Seeds (TMV-2)",
      description: "High-yielding groundnut variety with good kernel quality.",
      price: 520,
      category: "Seeds",
      image: "https://images.unsplash.com/photo-1574263867128-a3d5c1b1deae?w=400"
    },
    {
      id: 35,
      name: "Chili Seeds (Hybrid)",
      description: "Hot chili pepper seeds with uniform fruit size and high capsaicin content.",
      price: 750,
      category: "Seeds",
      image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400"
    },
    {
      id: 36,
      name: "Okra Seeds (Pusa A-4)",
      description: "High-yielding okra variety with tender pods and good market quality.",
      price: 380,
      category: "Seeds",
      image: "https://images.unsplash.com/photo-1574263867128-a3d5c1b1deae?w=400"
    },
    {
      id: 37,
      name: "Brinjal Seeds (Pusa Purple Long)",
      description: "Long purple brinjal variety with excellent taste and cooking quality.",
      price: 450,
      category: "Seeds",
      image: "https://images.unsplash.com/photo-1574263867128-a3d5c1b1deae?w=400"
    },
    {
      id: 38,
      name: "Cauliflower Seeds (Snowball)",
      description: "Early maturing cauliflower with compact white curds.",
      price: 420,
      category: "Seeds",
      image: "https://images.unsplash.com/photo-1568584711271-61c3b99b6d14?w=400"
    },
    {
      id: 39,
      name: "Radish Seeds (Pusa Chetki)",
      description: "Fast-growing radish variety with crisp texture and mild flavor.",
      price: 280,
      category: "Seeds",
      image: "https://images.unsplash.com/photo-1574263867128-a3d5c1b1deae?w=400"
    },
    {
      id: 40,
      name: "Calcium Nitrate Fertilizer",
      description: "Water-soluble calcium and nitrogen fertilizer for better fruit quality.",
      price: 890,
    }
  ];

  useEffect(() => {
    const fetchBlogImages = async () => {
      try {
        const response = await axios.get('http://localhost:9000/api/fetch-blog-images');
        const blogImages = response.data.images || [];
        
        // Update manual products with blog images where possible
        const updatedProducts = manualProducts.map((product, index) => {
          if (blogImages[index]) {
            return { ...product, image: blogImages[index].src };
          }
          return product;
        });
        
        setProducts(updatedProducts);
      } catch (error) {
        console.log('Failed to fetch blog images, using default images');
        setProducts(manualProducts);
      } finally {
        setLoading(false);
      }
    };
    
    fetchBlogImages();
  }, []);

  if (loading) {
    return <div className="text-center mt-5">Loading...</div>;
  }

  if (error) {
    return <div className="text-center mt-5 text-danger">{error}</div>;
  }

  return (
    <div className="container mt-4 mb-5">
      <h1
        className="text-center mb-3"
        style={{
          color: '#e8f5e9',
          textShadow: '0 3px 12px rgba(0,0,0,0.45)',
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
        }}
      >
        Our Products
      </h1>
      <p
        className="text-center mb-4"
        style={{
          color: '#cfd8dc',
          maxWidth: '640px',
          margin: '0 auto',
          fontSize: '0.98rem',
        }}
      >
        Browse carefully curated seeds, fertilizers, pesticides, and farm equipment to
        support healthy, productive fields.
      </p>

      <div className="row g-4 justify-content-center">
        {products
          .filter((product) => product.image || product.category === 'Pesticide')
          .map((product, index) => (
            <div
              key={product._id || product.id}
              className="col-12 col-sm-6 col-lg-4 d-flex"
            >
              <div
                className="card h-100 shadow-sm w-100 border-0"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.78)',
                  transition: 'transform 0.18s ease, box-shadow 0.18s ease',
                  borderRadius: '18px',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={getProductImage(product, index)}
                  className="card-img-top"
                  alt={product.name}
                  loading="lazy"
                  style={{ height: '170px', objectFit: 'cover' }}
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
                    <p
                      className="card-text fw-bold mb-2"
                      style={{ fontSize: '1.05rem', color: '#2d5a3d' }}
                    >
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

    </div>
  );
};

export default Products;
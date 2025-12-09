const express = require('express');
const app = express();
const mongoose = require('./dbconfig');
const cors = require('cors');
const bcrypt = require('bcrypt');
const axios = require('axios'); // Add axios for API requests
const cheerio = require('cheerio'); // Add cheerio for HTML parsing
require('dotenv').config();

app.use(cors());
app.use(express.json());

const saltRounds = 10;
const WEATHER_API_KEY = "826d0ebe4e417de6d712f6cc0827a00f";
const PEXELS_API_KEY = process.env.PEXELS_API_KEY;

// MongoDB Schemas & Models
const userSchema = new mongoose.Schema(
  {
    fname: String,
    lname: String,
    Mobilenumber: String,
    email: { type: String, unique: true },
    password: String,
    gender: String,
    role: { type: String, enum: ['admin', 'farmer', 'user'], default: 'user' },
  },
  { timestamps: true }
);

const cropSchema = new mongoose.Schema(
  {
    name: String,
    description: String,
    climate: String,
    soil: String,
    water: String,
    yield: String,
    image: String,
    price: Number,
    farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    category: String,
  },
  { timestamps: true }
);

const alertSchema = new mongoose.Schema(
  {
    crop: String,
    threshold: Number,
  },
  { timestamps: true }
);

const orderSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    items: Array,
    total: Number,
  },
  { timestamps: true }
);

const citySchema = new mongoose.Schema(
  {
    name: String,
    state: String,
  },
  { timestamps: true }
);

const User = mongoose.model('User', userSchema);
const Crop = mongoose.model('Crop', cropSchema);
const Alert = mongoose.model('Alert', alertSchema);
const Order = mongoose.model('Order', orderSchema);
const City = mongoose.model('City', citySchema);

const seedCropsData = [
  {
    name: 'Wheat',
    description:
      'Wheat is a staple food crop grown in temperate regions. It requires well-drained loamy soil and moderate rainfall.',
    climate: 'Temperate',
    soil: 'Loamy',
    water: 'Moderate',
    yield: '3-4 tons per hectare',
    image:
      'https://cdn.pixabay.com/photo/2023/04/11/04/11/ai-generated-7915705_1280.jpg',
  },
  {
    name: 'Rice',
    description:
      'Rice is a tropical crop grown in flooded fields. It requires clay soil and high rainfall or irrigation.',
    climate: 'Tropical',
    soil: 'Clay',
    water: 'High',
    yield: '4-6 tons per hectare',
    image:
      'https://cdn.pixabay.com/photo/2024/06/12/17/00/wheat-8825936_1280.jpg',
  },
  {
    name: 'Corn',
    description:
      'Corn is a versatile crop grown in various climates. It requires fertile soil and moderate water.',
    climate: 'Tropical to Temperate',
    soil: 'Fertile',
    water: 'Moderate',
    yield: '5-7 tons per hectare',
    image:
      'https://cdn.pixabay.com/photo/2023/12/08/00/09/corn-8436530_1280.jpg',
  },
  {
    name: 'Potato',
    description:
      'Potatoes are grown in cool climates. They require well-drained sandy loam soil and moderate water.',
    climate: 'Cool',
    soil: 'Sandy Loam',
    water: 'Moderate',
    yield: '20-25 tons per hectare',
    image:
      'https://cdn.pixabay.com/photo/2023/07/15/12/18/ai-generated-8128728_1280.png',
  },
  {
    name: 'Tomato',
    description:
      'Tomatoes are warm-season crops that require well-drained soil and plenty of sunlight.',
    climate: 'Warm',
    soil: 'Well-drained',
    water: 'Moderate',
    yield: '20-30 tons per hectare',
    image:
      'https://cdn.pixabay.com/photo/2024/05/29/22/04/tomato-juice-8797323_1280.png',
  },
  {
    name: 'Soybean',
    description:
      'Soybeans are legumes grown for their high protein content. They require fertile soil and moderate water.',
    climate: 'Temperate',
    soil: 'Fertile',
    water: 'Moderate',
    yield: '2-3 tons per hectare',
    image:
      'https://cdn.pixabay.com/photo/2024/07/01/04/14/ai-generated-8864274_1280.png',
  },
  {
    name: 'Cotton',
    description: 'Cotton is a fiber crop that requires warm climates and well-drained soil.',
    climate: 'Warm',
    soil: 'Well-drained',
    water: 'Moderate',
    yield: '1-2 tons per hectare',
    image:
      'https://cdn.pixabay.com/photo/2024/06/18/19/44/arbeiterinportrait-8838621_1280.jpg',
  },
  {
    name: 'Sugarcane',
    description:
      'Sugarcane is a tropical crop grown for sugar production. It requires fertile soil and high water.',
    climate: 'Tropical',
    soil: 'Fertile',
    water: 'High',
    yield: '60-70 tons per hectare',
    image:
      'https://cdn.pixabay.com/photo/2024/01/14/01/58/ai-generated-8507113_1280.jpg',
  },
  {
    name: 'Barley',
    description:
      'Barley is a cereal crop grown in temperate regions. It requires well-drained soil and moderate water.',
    climate: 'Temperate',
    soil: 'Well-drained',
    water: 'Moderate',
    yield: '2-3 tons per hectare',
    image:
      'https://cdn.pixabay.com/photo/2024/07/01/21/42/ai-generated-8866147_1280.png',
  },
  {
    name: 'Oats',
    description:
      'Oats are a cereal crop grown in cool climates. They require fertile soil and moderate water.',
    climate: 'Cool',
    soil: 'Fertile',
    water: 'Moderate',
    yield: '2-3 tons per hectare',
    image:
      'https://cdn.pixabay.com/photo/2024/08/19/17/25/ai-generated-8981230_1280.jpg',
  },
];

app.get('/api/weather', async (req, res) => {
  const city = req.query.city || "London"; // Default city is London
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric`;

  try {
    const response = await axios.get(apiUrl);
    res.json(response.data);
  } catch (error) {
    console.error("Error fetching weather data:", error.message);
    res.status(500).json({ error: "Failed to fetch weather data" });
  }
});

// User Management Routes

// Register a new user
app.post('/register', async (req, res) => {
  try {
    const { fname, lname, mobilenumber, email, password, gender, role } = req.body;

    const hashedPassword = await bcrypt.hash(password, saltRounds);
    await User.create({
      fname,
      lname,
      Mobilenumber: mobilenumber,
      email,
      password: hashedPassword,
      gender,
      role: role || 'user',
    });

    res.json({ message: 'Data inserted successfully' });
  } catch (err) {
    console.log(err);
    if (err.code === 11000 && err.keyPattern && err.keyPattern.email) {
      return res.status(400).json({ message: 'Email already registered' });
    }
    res.status(500).json({ message: 'Database error' });
  }
});

// Login existing user
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    res.json({
      message: 'Login successful',
      user: {
        id: user._id,
        fname: user.fname,
        lname: user.lname,
        email: user.email,
        role: user.role || 'user',
      },
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Database error' });
  }
});

// Get all users
app.get('/userData', async (req, res) => {
  try {
    const users = await User.find().lean();
    const shaped = users.map((u) => ({
      ...u,
      userid: u._id,
    }));
    res.json(shaped);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Database error' });
  }
});

// Delete a user
app.delete('/deleteUser/:id', async (req, res) => {
  try {
    const uID = req.params.id;
    await User.findByIdAndDelete(uID);
    res.json({ message: 'Data Deleted' });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Database error' });
  }
});

// Update a user
app.put('/updateUser/:id', async (req, res) => {
  try {
    const uID = req.params.id;
    const { fname, lname, Mobilenumber, mobilenumber, email, password, gender } = req.body;

    const update = {
      fname,
      lname,
      Mobilenumber: Mobilenumber || mobilenumber,
      email,
      gender,
    };

    if (password) {
      update.password = await bcrypt.hash(password, saltRounds);
    }

    await User.findByIdAndUpdate(uID, update, { new: true });
    res.json({ message: 'Data Updated' });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Database error' });
  }
});

// Market Price Alerts Routes

// Fetch available crops
app.get('/api/crops', async (req, res) => {
  try {
    const crops = await Crop.find().lean();
    res.json(crops);
  } catch (err) {
    console.error('Error fetching crops:', err);
    res.status(500).json({ error: 'Error fetching crops' });
  }
});

// Create a crop (product) - used by farmers to add products
app.post('/api/crops', async (req, res) => {
  try {
    const { name, description, price, image, farmerId, category } = req.body;

    if (!name || price === undefined || !farmerId) {
      return res.status(400).json({ message: 'name, price and farmerId are required' });
    }

    const crop = await Crop.create({
      name,
      description,
      price,
      image,
      farmerId,
      category,
    });

    res.status(201).json(crop);
  } catch (err) {
    console.error('Error creating crop:', err);
    res.status(500).json({ message: 'Failed to create crop' });
  }
});

// Fetch crops for a specific farmer
app.get('/api/crops/farmer/:farmerId', async (req, res) => {
  try {
    const { farmerId } = req.params;
    const crops = await Crop.find({ farmerId }).lean();
    res.json(crops);
  } catch (err) {
    console.error('Error fetching farmer crops:', err);
    res.status(500).json({ message: 'Failed to fetch farmer crops' });
  }
});

// Set price alert
app.post('/api/set-alert', async (req, res) => {
  const { crop, threshold } = req.body;
  if (!crop || !threshold) {
    res.status(400).json({ error: 'Crop and threshold are required' });
    return;
  }

  try {
    await Alert.create({ crop, threshold });
    res.json({ message: 'Alert set successfully' });
  } catch (err) {
    console.error('Error setting alert:', err);
    res.status(500).json({ error: 'Error setting alert' });
  }
});

// Fetch market data
app.get('/api/market-data', (req, res) => {
  const crop = req.query.crop;
  if (!crop) {
    res.status(400).json({ error: 'Crop is required' });
    return;
  }

  // Fetch market data (dummy data for now)
  const marketData = {
    currentPrice: Math.random() * 100,
    historicalData: [Math.random() * 100, Math.random() * 100, Math.random() * 100],
  };
  res.json(marketData);
});

// Orders Table Routes
app.post('/api/orders', async (req, res) => {
  const { cart, total, userId } = req.body;

  if (!cart || !cart.length || !userId) {
    return res.status(400).json({ error: 'Missing order data' });
  }

  try {
    const order = await Order.create({
      userId,
      items: cart,
      total,
    });
    res.json({ success: true, orderId: order._id });
  } catch (err) {
    console.error('Order insert error:', err);
    res.status(500).json({ error: 'Order failed' });
  }
});

// Get all orders (admin)
app.get('/api/orders', async (req, res) => {
  try {
    const orders = await Order.find().lean();
    res.json(orders);
  } catch (err) {
    console.error('Order fetch error:', err);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Get orders for a specific user
app.get('/api/orders/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const orders = await Order.find({ userId }).lean();
    res.json(orders);
  } catch (err) {
    console.error('User order fetch error:', err);
    res.status(500).json({ error: 'Failed to fetch user orders' });
  }
});

app.get('/citylist', async (req, res) => {
  try {
    const cities = await City.find().lean();
    res.status(200).json(cities);
  } catch (err) {
    console.error('City fetch error:', err);
    res.status(500).json({ message: 'Database issue' });
  }
});

app.get('/api/images', async (req, res) => {
  const query = req.query.query || 'agriculture';

  if (!PEXELS_API_KEY) {
    return res.status(500).json({ error: 'PEXELS_API_KEY is not configured' });
  }

  try {
    const response = await axios.get(
      `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=10`,
      {
        headers: { Authorization: PEXELS_API_KEY },
      }
    );

    const images = (response.data.photos || [])
      .map((photo) => photo.src && photo.src.medium)
      .filter(Boolean);

    res.json({ images });
  } catch (error) {
    console.error('Error fetching Pexels images:', error.message);
    res.status(500).json({ error: 'Failed to fetch images' });
  }
});

// Fetch images from blog URL
app.get('/api/fetch-blog-images', async (req, res) => {
  try {
    const blogUrl = 'https://agtech.folio3.com/blogs/rise-of-agriculture-ecommerce-in-2024/';
    const response = await axios.get(blogUrl);
    const $ = cheerio.load(response.data);

    const images = [];
    $('img').each((index, element) => {
      const src = $(element).attr('src');
      if (src && (src.includes('crop') || src.includes('agriculture') || src.includes('farm'))) {
        images.push({ src });
      }
    });

    res.json({ images });
  } catch (error) {
    console.error('Error fetching blog images:', error.message);
    res.status(500).json({ error: 'Failed to fetch blog images' });
  }
});

// Fetch disease images from blog URL
app.get('/api/fetch-disease-images', async (req, res) => {
  try {
    const blogUrl = 'https://agtech.folio3.com/blogs/rise-of-agriculture-ecommerce-in-2024/';
    const response = await axios.get(blogUrl);
    const $ = cheerio.load(response.data);

    const images = [];
    $('img').each((index, element) => {
      const src = $(element).attr('src');
      if (src && (src.includes('disease') || src.includes('blight') || src.includes('mildew') || src.includes('rust') || src.includes('spot') || src.includes('wilt'))) {
        images.push({ src });
      }
    });

    // If no specific disease images found, fall back to general crop images
    if (images.length === 0) {
      $('img').each((index, element) => {
        const src = $(element).attr('src');
        if (src && (src.includes('crop') || src.includes('agriculture') || src.includes('farm') || src.includes('plant'))) {
          images.push({ src });
        }
      });
    }

    res.json({ images });
  } catch (error) {
    console.error('Error fetching disease images:', error.message);
    res.status(500).json({ error: 'Failed to fetch disease images' });
  }
});

// Start the server
app.listen(9000, (err) => {
  if (err) console.log(err);
  else console.log('Server running on port 9000');
});

// Load environment variables at the absolute top of the file
require('dotenv').config(); 

const express = require('express');
const path = require('path'); 
const mongoose = require('mongoose');
const Product = require('./models/productModel'); 
const productRoute = require('./routes/productRoute');
const errorMiddleware = require('./middleware/errorMiddleware');
const cors = require('cors');

const app = express();

const PORT = process.env.PORT || 3000;
const MONGO_URL = process.env.MONGO_URL;

// 1. FIXED CORS: Changed origin to your Vite frontend port so your UI can communicate with it
const corsOptions = {
  origin: ['http://localhost:5181', 'http://localhost:5176', 'http://localhost:5177', 'http://localhost:5178', 'http://localhost:5179', 'http://localhost:5180'],
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

app.use(express.json());
app.use(express.urlencoded({ extended: false })); 

app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); 

// Scope your product routes to avoid collisions with the home route
app.use('/api', productRoute); 

// 2. FIXED ROUTE: Removed the 'throw new Error' which was intentionally breaking the root path
app.get('/', (req, res) => {
  res.send('Hello NODE API, My name is Simangaliso');
});

// 3. FIXED ROUTE PATHS: Changed from singular '/product' to plural '/api/products' to match frontend fetches
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json(products);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: error.message });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);
    
    if (!product) {
      return res.status(404).json({ message: `Cannot find any product with ID ${id}` });
    }
    
    res.status(200).json(product);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(200).json(product);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: error.message });
  }
});

app.put('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndUpdate(id, req.body, { new: true });

    if (!product) {
      return res.status(404).json({ message: `Cannot find any product with ID ${id}` });
    }

    res.status(200).json(product);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: error.message });
  }
});

app.delete('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({ message: `Cannot find any product with ID ${id}` });
    }

    res.status(200).json({ message: "Product deleted successfully", deletedProduct: product });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: error.message });
  }
});

// Always put error middleware at the very bottom after all routes
app.use(errorMiddleware);

// MongoDB Connection & Server Initialization
mongoose.connect(MONGO_URL)
.then(() => {
  console.log('Connected to MongoDB');
  app.listen(PORT, () => {
    console.log(`Node API app is running on port ${PORT}`);
  });
})
.catch((error) => {
  console.log('MongoDB connection error:', error);
});
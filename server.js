// Load environment variables at the absolute top of the file
require('dotenv').config(); 

const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/productModel'); // <-- 1. IMPORT YOUR MODEL
const productRoute = require('./routes/productRoute');
const errorMiddleware=require('./middleware/errorMiddleware')
var cors=require('cors')

const app = express();

const PORT = process.env.PORT || 3000;
const MONGO_URL = process.env.MONGO_URL;

var corsOptions={
  origin:'http://example.com',
  optionsSuccessStatus:200
}
app.use(cors(corsOptions))
app.use(express.json());
app.use(express.urlencoded({ extended: false })); // <-- Added extended: false for standard URL encoding

// Scope your product routes to avoid collisions with the home route
app.use('/api', productRoute); 

// 1. GET ROUTE: Home/Welcome test route
app.get('/', (req, res) => {
  throw new Error('fake error');
  res.send('Hello NODE API, My name is Simangaliso');
});

// 2. GET ROUTE: Fetch all products from the database
app.get('/products', async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json(products);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: error.message });
  }
});

// 3. GET ROUTE: Fetch a single product by its unique MongoDB ID
app.get('/product/:id', async (req, res) => {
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

// 4. POST ROUTE: Save a new product to the database
app.post('/product', async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(200).json(product);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: error.message });
  }
});

// 5. PUT ROUTE: Update a product in the database by its ID
app.put('/product/:id', async (req, res) => {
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

// 6. DELETE ROUTE: Remove a product from the database by its ID
app.delete('/product/:id', async (req, res) => {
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

// ==========================================
// MongoDB Connection & Server Initialization
// ==========================================
mongoose.connect(MONGO_URL)
.then(() => {
  console.log('Connected to MongoDB');
  
  // 2. FIXED TEMPLATE LITERAL STRINGS HERE (Backticks)
  app.listen(PORT, () => {
    console.log(`Node API app is running on port ${PORT}`);
  });
})
.catch((error) => {
  console.log('MongoDB connection error:', error);
});
const express = require('express');
const router = express.Router(); 
const Product = require('../models/productModel'); 

// Import your controller functions here
const { getProducts, getProduct, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');

// 1. Home/Welcome test route for this router
// Accessible at: GET http://localhost:3000/api/
router.get('/', (req, res) => {
  res.send('Hello NODE API, My name is Simangaliso');
});

// 2. GET ROUTE: Fetch all products (Cleaned up using the Controller)
// FIX: Changed from '/products' to '/' because '/api' is already prepended in server.js
// Accessible at: GET http://localhost:3000/api/
router.get('/', getProducts); 

// 3. GET ROUTE: Fetch a single product by its unique MongoDB ID
// FIX: Changed from '/products/:id' to '/:id'
// Accessible at: GET http://localhost:3000/api/:id
router.get('/:id', async (req, res) => {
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
// FIX: Changed from '/products' to '/'
// Accessible at: POST http://localhost:3000/api/
router.post('/', async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product); 
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: error.message });
  }
});

// 5. PUT ROUTE: Update a product in the database by its ID
// FIX: Changed from '/products/:id' to '/:id'
// Accessible at: PUT http://localhost:3000/api/:id
router.put('/:id', async (req, res) => {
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
// FIX: Changed from '/products/:id' to '/:id'
// Accessible at: DELETE http://localhost:3000/api/:id
router.delete('/:id', async (req, res) => {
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

module.exports = router;
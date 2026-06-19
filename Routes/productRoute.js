const express = require('express');
const router = express.Router(); 
const Product = require('../models/productModel'); 

// Import your controller functions here
const { getProducts,getProduct,createProduct,updateProduct,deleteProduct } = require('../controllers/productController');


// 1. Home/Welcome test route for this router
router.get('/', (req, res) => {
  res.send('Hello NODE API, My name is Simangaliso');
});

// 2. GET ROUTE: Fetch all products (Cleaned up using the Controller)
// Accessible at: GET http://localhost:3000/api/products
router.get('/products', getProducts); // <-- Look how clean this is now!

// 3. GET ROUTE: Fetch a single product by its unique MongoDB ID
router.get('/products/:id', async (req, res) => {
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
router.post('/products', async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product); 
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: error.message });
  }
});

// 5. PUT ROUTE: Update a product in the database by its ID
router.put('/products/:id', async (req, res) => {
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
router.delete('/products/:id', async (req, res) => {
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
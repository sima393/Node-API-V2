const Product = require('../models/productModel');
const asyncHandler = require('express-async-handler');

// 1. Get all products
const getProducts = asyncHandler(async (req, res) => {
    try {
        const products = await Product.find({});
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 2. Get a single product
// FIX: Changed function name from 'getproduct' to 'getProduct' to match your router import
const getProduct = asyncHandler(async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({ message: `Cannot find any product with ID ${id}` });
        }

        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 3. Create a product
const createProduct = asyncHandler(async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 4. Update a product
const updateProduct = asyncHandler(async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findByIdAndUpdate(id, req.body, { new: true });

        if (!product) {
            return res.status(404).json({ message: `Cannot find any product with ID ${id}` });
        }

        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 5. Delete product
const deleteProduct = asyncHandler(async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findByIdAndDelete(id);

        if (!product) {
            return res.status(404).json({ message: `Cannot find any product with ID ${id}` });
        }

        res.status(200).json({ message: "Product deleted successfully", deletedProduct: product });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = {
    getProducts,
    getProduct, // FIX: Matched the capitalized export name
    createProduct,
    updateProduct,
    deleteProduct
};
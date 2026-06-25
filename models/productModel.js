const mongoose = require('mongoose');

const productSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Please enter the product name']
        },
        quantity: {
            type: Number,
            required: false, // Changed to false
            default: 0,
        },
        price: {
            type: Number,
            required: false, // Changed to false
            default: 0       // Added a default fallback value
        },
        image: {
            type: String,
            required: false,
        }
    },
    {
        timestamps: true
    }
);

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
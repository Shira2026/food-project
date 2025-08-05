const mongoose = require('mongoose');
const productSchema = new mongoose.Schema({
    code: { type: String, required: true },
    name: { type: String, required: true },
    description: { type: String, required: true },
    image_url: { type: String, required: true },
    price: { type: Number, required: true },
    code_category: { type: String, required: true },
    in_stock: { type: Boolean, required: true },
    location: { type: Number, required: true },
});
product= mongoose.model('products', productSchema);
module.exports =product;

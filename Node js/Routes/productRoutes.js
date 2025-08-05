const express = require('express');
const router = express.Router();
const productController = require('../Controllers/productController');

// נתיב לקבלת מוצרים לפי קטגוריה
router.get('/products', productController.getProductsByCategory);
router.get("/by-location",productController.getProductsByLocation);
router.get('/product/:code',productController.getProductById);
router.post("/addProduct", productController.addProduct);           // POST /
router.delete("/deleteProduct/:code", productController.deleteProduct);   // DELETE /:id
router.put("/updateProduct/:code", productController.updateProduct);      // PUT /:id
router.get("/getAllProducts", productController.getAllProducts);

module.exports = router;



const express = require("express");
const router = express.Router();
const productsToOrdersController = require("../Controllers/productsToOrdersController");

// /productsorders
// מחיקת כל המוצרים להזמנה לפי `orderCode`
router.delete("/deleteItems/:orderCode",productsToOrdersController.deleteOrderItems);
router.get("/orderProducts/:orderCode",productsToOrdersController.getProductsByOrder);
module.exports = router;

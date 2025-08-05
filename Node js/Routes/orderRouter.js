const express = require("express");
const router = express.Router();
const orderController = require("../Controllers/orderController");
// /api
router.get("/getOrders",orderController.getOrders);
// router.get("/orders/:userCode", orderController.getOrderByIdCustumer);
router.post("/addOrder", orderController.addOrder);
router.delete("/deleteOrder/:orderCode",orderController.deleteOrder);
router.put("/updateOrder/:orderCode",orderController.updateOrder);
// router.get("/orders/:orderCode",orderController.getOrderByCode);
router.get("/orders/byCode/:orderCode", orderController.getOrderByCode);
router.get("/orders/byUser/:userCode", orderController.getOrderByIdCustumer);
module.exports = router;

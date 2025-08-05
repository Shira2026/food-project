const express = require('express');
const router = express.Router();
const categoryController=require("../Controllers/categoryController")
// /
router.get("/",categoryController.getcategoryByLocationOne);
router.get('/nuvber',categoryController.getNameAndIdFromNuvber)
router.get("/getCategories",categoryController.getCategories);
module.exports = router;

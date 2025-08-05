const mongoose = require('mongoose');
const recordSchema = new mongoose.Schema({
  recordCode: {type: String},
  productCode: {type: String, required: true,},
  orderCode: {type: String,required: true,},
  quantity: {type: Number,required: true, min: 1,},
});
ProductsToOrders = mongoose.model("product_orders", recordSchema);
module.exports=ProductsToOrders;
const mongoose=require('mongoose');
const orderSchema = new mongoose.Schema({
    orderCode: { type: String},
    orderDate: {  type: Date, required: true  },
    dueDate: {  type: Date, required: true  },
    userCode:{type:String, required: true} ,
});
Order = mongoose.model('orders', orderSchema);
module.exports = Order;


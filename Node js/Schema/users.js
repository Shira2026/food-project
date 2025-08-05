const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
  userCode: {type: String },
  username: {type: String,required: true,unique: true,},
  email: {type: String,required: true,unique: true,},
  password: {type: String,required: true,},
  street: {type: String,required: true,},
  city: { type: String,required: true,},
  houseNumber: {type: Number,required: true,},
  phoneNumber: {type: String, required: true,},
  status: {type: String, default: "active",},
  isAdmin: { type: Boolean, default: false }, // שדה המנהל
});
user = mongoose.model("users", userSchema);
module.exports=user;

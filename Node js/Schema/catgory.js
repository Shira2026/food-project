const mongoose = require("mongoose");
const CategorySchema = new mongoose.Schema({
    categoryCode: {type: String, required: true},
    categoryName: {type: String, required: true},
    isActive: {type:Boolean, required: true},
    location: {type: String, required: true},
    image: {type: String, required: true},
});

module.exports = mongoose.model("catgorys", CategorySchema);

const Product = require("../Schema/products");
// סינון מוצרים לפי קטגוריה
//     /products?category=
// תקין
module.exports.getProductsByCategory = async (req, res) => {
    const { category } = req.query; // מקבל פרמטר קטגוריה מהבקשה
    console.log("Category received:", category);
    try {
        const products = await Product.find({ code_category: category });
        res.json(products); // מחזיר את המוצרים בפורמט JSON
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch products' });
    }
};
//סינון מוצרים לפי ארצות
//    /by-location?location=
//תקין
module.exports.getProductsByLocation = async (req, res) => {
    const { location } = req.query; // קבלת המיקום מהבקשה
    console.log("Location received:", location);
    try {
        const products = await Product.find({ location: location }); // סינון לפי המיקום
        res.json(products); // החזרת המוצרים בפורמט JSON

    } catch (error) {
        console.error("Error fetching products by location:", error);
        res.status(500).json({ error: 'Failed to fetch products' });
    }
};
//שליפת מוצר לפי קוד מוצר
//תקין
module.exports.getProductById = async (req, res) => {
    try {
        const  productCode  = req.params.code; // קבלת קוד מוצר מהכתובת
        console.log(productCode);
        const product = await Product.findOne({ _id: productCode});

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json({ product });
    } catch (error) {
        res.status(500).json({ message: "Error retrieving product", error: error.message });
    }
};
// const Product = require("../models/Product");

// ➕ הוספת מוצר
module.exports.addProduct = async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    const saved = await newProduct.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ❌ מחיקת מוצר
module.exports.deleteProduct = async (req, res) => {
  try {
    const id = req.params.code;
    console.log("ID to delete:", req.params.id);
    const deleted = await Product.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "Product not found" });
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ✏️ עריכת מוצר
module.exports.updateProduct = async (req, res) => {
  try {
    const code  = req.params.code;
    const updated = await Product.findByIdAndUpdate(code, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Product not found" });
    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
// 📥 שליפת כל המוצרים
module.exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find(); // שליפת כל המוצרים
    res.status(200).json(products);        // שליחה ללקוח
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};





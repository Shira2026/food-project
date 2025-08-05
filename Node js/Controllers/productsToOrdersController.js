const ProductsOrders = require("../Schema/productsOrders");
//מחיקת מוצרים להזמנות לפי קוד הזמנה
//תקין
module.exports.deleteOrderItems = async (req, res) => {
    try {
        const orderCode = req.params.orderCode;

        // חיפוש מוצרים לפי קוד הזמנה
        const orderItems = await ProductsOrders.find({ orderCode });

        if (orderItems.length === 0) {
            return res.status(404).json({ message: "No products found for this order" });
        }

        // מחיקת כל המוצרים השייכים להזמנה
        const result = await ProductsOrders.deleteMany({ orderCode });

        console.log(result.deletedCount + " מוצרים נמחקו");
        return res.status(200).json({ message: "הזמנה נמחקה בהצלחה", deletedCount: result.deletedCount });
        
    } catch (error) {
        res.status(500).json({ message: "Error deleting products for the order", error: error.message });
    }
};

//שליפת רשימת מוצרים לפי קוד הזמנה
//רץ
const Product = require("../Schema/products");

module.exports.getProductsByOrder = async (req, res) => {
    try {
        const orderCode = req.params.orderCode;
         console.log(orderCode);
         console.log(req.params.orderCode);
        
        if (!orderCode) {
            return res.status(400).json({ message: "נא לספק קוד הזמנה" });
        }
        
        const query = { orderCode: String(orderCode) };
        
        //  שליפת "מוצרים להזמנה" לפי קוד הזמנה
        const productsToO = await ProductsOrders.find(query);
         console.log(productsToO);
        
        if (productsToO.length === 0) {
            return res.status(404).json({ message: "לא נמצאו מוצרים להזמנה זו" });
        }
        
        //  שליפת פרטי המוצרים לפי קוד מוצר
        const productDetails = [];
        //מעבר על המוצרים
        for (const productOrder of productsToO) {
           
            const product = await Product.findOne({ code: productOrder.productCode });
            console.log(product);
            productDetails.push({
                code: productOrder.productCode,
                name: product.name,
                description: productOrder.description || product.description,
                image_url: productOrder.image_url || product.image_url,
                price: product.price,
                code_category: productOrder.code_category || product.code_category,
                in_stock: productOrder.in_stock !== undefined ? productOrder.in_stock : product.in_stock,
                location: productOrder.location || product.location
            });
        }
        
        res.status(200).json({ products: productDetails });
        
    } catch (error) {
        res.status(500).json({ message: "שגיאה בשליפת מוצרים להזמנה", error: error.message });
    }
};




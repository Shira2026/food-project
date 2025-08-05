const catgory=require("../Schema/catgory");
// שליפת כל הקטגוריות
//תקין
//     /getCategories - ניתוב
module.exports.getCategories = async (req, res) => {
    try {
        const categories = await catgory.find({}, { categoryCode: 1, categoryName: 1 }); // מחזיר רק code ו-name
        res.json(categories);
    } catch (error) {
        console.error("Error fetching categories:", error);
        res.status(500).json({ error: "Error fetching categories" });
    }
};
//פונקציה שמסננת את הקטגוריות של הארצות
//  / - ניתוב
//תקין
module.exports.getcategoryByLocationOne = async (req, res) => {
    try {
        const category = await catgory.find({ location: 1 }); // סינון רק למיקום 1
        res.json(category);
    } catch (error) {
        console.error("Error fetching products by location:", error);
        res.status(500).json({ error: 'Failed to fetch products' });
    }
};
// פונקציה שמסננת את הקטגוריות בתפריט הראשית
// /nuvber - ניתוב
//תקין
module.exports.getNameAndIdFromNuvber = async (req, res) => {
    try {
        const cat = await catgory.find({
            categoryName: { $exists: true, $ne: "" },  // לוודא ששם הקטגוריה קיים ולא ריק
            categoryCode: { $exists: true },         // לוודא שהקוד קיים
            location: 0                            // סינון לפי מיקום 0
        }).select({ categoryName: 1, categoryCode: 1 });// שרק השדות האלו יוחזרו
        res.json(cat);

    } catch (error) {
        console.error("Error", error);
        res.status(500).json({ error: 'Failed to fetch products' });
    }
};


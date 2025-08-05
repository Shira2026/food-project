const Order = require("../Schema/orders");
const ProductsOrders = require("../Schema/productsOrders");
const Product = require("../Schema/products");
//שליפת הזמנה עפ קוד לקוח
//תקין
//  get  /api/orders/:userCode
module.exports.getOrderByIdCustumer = async (req, res) => {
    try {
      const userCode = req.params.userCode; // קבלת קוד הלקוח מהכתובת
      // שליפת הזמנות הלקוח
      const orders = await Order.find({ userCode });
      
      if (!orders || orders.length === 0) {
        return res.status(404).json({ message: "No orders found for this user" });
      }
      
      // מערך לאחסון כל המוצרים
      const allProducts = [];
      
      // לולאה על כל ההזמנות
      for (let i = 0; i < orders.length; i++) {
        // שליפת מוצרים להזמנה ספציפית
        const productOr = await ProductsOrders.find({ orderCode: orders[i].orderCode });
        
        // לולאה על המוצרים בהזמנה
        for (let j = 0; j < productOr.length; j++) {
          // שליפת פרטי המוצר
          const products = await Product.find({ code: productOr[j].productCode });
          
          // הוספת המוצרים למערך הכללי
          allProducts.push(...products);
        }
      }
      
      // יצירת אובייקט המכיל את ההזמנות והמוצרים
      const items = { orders, products: allProducts };
      
      // החזרת התגובה
      res.status(200).json({ items });
    
    } catch (error) {
      // טיפול בשגיאות
      res.status(500).json({ 
        message: "Error retrieving orders", 
        error: error.message 
      });
    }
}

const nodemailer = require("nodemailer");

// פונקציה להוספת הזמנה ושליחה לאמייל
//תקין
// post  /api/addOrder
module.exports.addOrder = async (req, res) => {
  try {
    const userCode = req.body.userCode; // קבלת קוד לקוח, מערך מוצרים ואימייל
    const items=req.body.items;
    const email=req.body.email;

    if (!userCode || !items || !items.length || !email) {
      return res.status(400).json({ message: "נא לספק קוד לקוח, אימייל ומערך מוצרים" });
    }

    const orderCode = "ORD" + Math.floor(10000 + Math.random() * 90000);
    // יצירת הזמנה חדשה
    const newOrder = new Order({
      orderCode:orderCode,
      orderDate: new Date(),//תאריך נוכחי
      dueDate: new Date(new Date().setDate(new Date().getDate() + 7)),// תאריך בעוד שבוע
      userCode:userCode
    });
    // שמירה
    const savedOrder = await newOrder.save();
    // יצירת מוצר להזמנה לכל מוצר
    const orderItems = items.map(item => ({
      recordCode:"PRO" + Math.floor(10000 + Math.random() * 90000),
      productCode: item.productCode,
      orderCode: savedOrder.orderCode,
      quantity: item.quantity,
    }));
    //שמירת המוצרים
    await ProductsOrders.insertMany(orderItems);


    // שליחת מייל ללקוח עם פרטי ההזמנה
    await sendOrderEmail(email, savedOrder, orderItems);

    res.status(201).json({
      message: "ההזמנה נוספה בהצלחה ונשלחה הודעת מייל",
      order: savedOrder,
      products: orderItems
    });

  } catch (error) {
    res.status(500).json({ message: "שגיאה בהוספת ההזמנה", error: error.message });
  }
};

// פונקציה לשליחת מייל עם פרטי ההזמנה
const sendOrderEmail = async (toEmail, order, orderItems) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "shiraalfasy100@gmail.com", // הכנס את כתובת האימייל 
        pass: "oebr dxws nqyz tguj"   // הכנס את הסיסמה  
      }
    });

    const itemsHtml = orderItems.map(item => `<li>Product: ${item.productCode}, Quantity: ${item.quantity}</li>`).join("");

    const mailOptions = {
      from: "shiraalfasy100@gmail.com",
      to: toEmail,
      subject: `Order Confirmation - ${order.orderCode}`,
      html: `
        <h2>Hello, your order has been successfully received!</h2>
        <p>Order Code: <strong>${order.orderCode}</strong></p>
        <p>Order Date: ${new Date(order.orderDate).toLocaleDateString()}</p>
        <p>Estimated Delivery Date: ${new Date(order.dueDate).toLocaleDateString()}</p>
        <h3>Order Details:</h3>
        <ul>${itemsHtml}</ul>
        <p>Thank you for shopping with us!</p>
      `
    };
    
    // Log the email details in the console
    console.log("========== Email Sent ==========");
    console.log("To:", mailOptions.to);
    console.log("Subject:", mailOptions.subject);
    console.log("HTML Content:", mailOptions.html);
    console.log("================================");

    await transporter.sendMail(mailOptions);
    console.log("Email sent successfully!");
  } catch (error) {
    console.error("Failed to send email:", error);
  }
};

//מחיקת הזמנה
//תקין
//   delete  /deleteOrder/:orderCode
exports.deleteOrder = async (req, res) => {
    try {
        const orderCode  = req.params.orderCode;
        console.log(" found:", orderCode);

        // חיפוש ההזמנה
        const order = await Order.findOne({ orderCode });
        if (!order) {
            return res.status(404).json({ message: "הזמנה לא נמצאה" });
        }

        // בדיקת תאריך יעד
        const currentDate = new Date();
        if (new Date(order.dueDate) < currentDate) {
            return res.status(400).json({ message: "לא ניתן למחוק, תאריך היעד עבר!" });
        }
        const products = await ProductsOrders.find({ orderCode });
        console.log("Products found:", products);
        
        // מחיקת כל המוצרים בהזמנה
        await ProductsOrders.deleteMany({ products});
        // מחיקת ההזמנה
         await Order.deleteOne({ orderCode });

        res.status(200).json({ message: "הזמנה נמחקה בהצלחה" });
    } catch (error) {
        res.status(500).json({ message: "שגיאה בשרת", error });
    }
};

//עדכון הזמנה
//תקין
//  put  /updateOrder/:orderCode
module.exports.updateOrder = async (req, res) => {
    try {
        const { orderCode } = req.params;
        const { dueDate } = req.body; //  תאריך יעד

        if (!orderCode) {
            return res.status(400).json({ message: "נא לספק קוד הזמנה" });
        }

        if (!dueDate) {
            return res.status(400).json({ message: "נא לספק תאריך יעד חדש" });
        }

        // בדיקה אם ההזמנה קיימת
        const order = await Order.findOne({ orderCode });
        if (!order) {
            return res.status(404).json({ message: "הזמנה לא נמצאה" });
        }
        // בדיקה אם תאריך היעד המקורי כבר עבר
        const currentDate = new Date();
        console.log(currentDate);
        const orderDueDate = new Date(order.dueDate);
        console.log(orderDueDate);

        if(dueDate<currentDate){
          return res.status(400).json({ message:" לא ניתן לעדכן הזמנה שהתאריך היעד החדש עבר" });
         }
        if (orderDueDate < currentDate) {
            return res.status(400).json({ message: "לא ניתן לעדכן הזמנה שתאריך היעד שלה כבר עבר" });
        }

        // עדכון תאריך יעד בלבד
        const updatedOrder = await Order.findOneAndUpdate(
            { orderCode },
            { dueDate },
            { new: true } // מחזיר את ההזמנה המעודכנת
        );

        res.status(200).json({ message: "תאריך היעד עודכן בהצלחה", updatedOrder });

    } catch (error) {
        res.status(500).json({ message: "שגיאה בעדכון תאריך היעד", error: error.message });
    }
};

//צפייה ברשימת ההזמנות
//תקין
// get   /getOrders
module.exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find();

    res.status(200).json({ orders });
  } catch (error) {
    res.status(500).json({ message: "Error retrieving orders", error: error.message });
  }
};
//חיפוש הזמנה לפי קוד הזמנה
// get  /orders/:orderCode
module.exports.getOrderByCode = async (req, res) => {
  try {
    const order = await Order.findOne({ orderCode: req.params.orderCode });
    const productsOrders = await ProductsOrders.find({ orderCode: req.params.orderCode });

    const productsWithDetails = await Promise.all(
      productsOrders.map(async (productOrder) => {
        const foundProduct = await Product.findOne({ code: productOrder.productCode });

        return {
          productCode: productOrder.productCode,
          quantity: productOrder.quantity,
          productName: foundProduct ? foundProduct.name : 'לא נמצא שם מוצר',
          price: foundProduct ? foundProduct.price : 0,
        };
      })
    );

    res.json({ order, products: productsWithDetails });
  } catch (err) {
    res.status(500).json({ message: "שגיאה בטעינת ההזמנה", error: err.message });
  }
};

















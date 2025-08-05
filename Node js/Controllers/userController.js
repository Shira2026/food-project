const User = require("../Schema/users");

//הוספת משתמש
//תקין
module.exports.addUser = async (req, res) => {
  try {
    const { username, email, password, street, city, houseNumber, phoneNumber } = req.body;

    // // בדיקה אם כל השדות חובה מולאו (ללא userCode)
    if (!username || !email || !password || !street || !city || !houseNumber || !phoneNumber) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // // בדיקת מבנה תקין של אימייל
    // const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // if (!emailRegex.test(email)) {
    //   return res.status(400).json({ message: "Invalid email format" });
    // }

    // // בדיקת אורך הסיסמה (לפחות 6 תווים)
    // if (password.length < 6) {
    //   return res.status(400).json({ message: "Password must be at least 6 characters long" });
    // }

    // // בדיקה שהטלפון מכיל רק מספרים (ופוטנציאלית פלוס בהתחלה)
    // const phoneRegex = /^[+]?[0-9]{9,15}$/;
    // if (!phoneRegex.test(phoneNumber)) {
    //   return res.status(400).json({ message: "Invalid phone number format" });
    // }

    // // בדיקה שמספר הבית מכיל רק ספרות
    // if (!/^\d+$/.test(houseNumber)) {
    //   return res.status(400).json({ message: "House number must be a number" });
    // }

    //  בדיקה אם המשתמש כבר קיים לפי email
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    //  יצירת userCode אוטומטי
    const userCode = "USR" + Math.floor(10000 + Math.random() * 90000);

    const status = "active";

    //  יצירת משתמש חדש
    const newUser = new User({
      userCode,
      username,
      email,
      password, 
      street,
      city,
      houseNumber,
      phoneNumber,
      status,
      isAdmin: false
    });
    
    await newUser.save();
    res.status(201).json({ message: "User created successfully", user: newUser });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

//התחברות משתמש
// תקין
module.exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("Incoming request:", req.body); // בדיקת הנתונים שמתקבלים

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }
    
    // בדיקה אם המשתמש נמצא
    const user = await User.findOne({ email });
    console.log("Found user:", user);

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    console.log("Comparing passwords:", password, user.password);

    // בדיקה אם הסיסמה שהתקבלה זהה לסיסמת המשתמש
    if (user.password !== password) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // החזרת מידע על המשתמש כולל האם הוא מנהל
    res.status(200).json({
      message: "Login successful",
      user: {
        userCode: user.userCode,
        username: user.username,
        email: user.email,
        isAdmin: user.isAdmin,
        street: user.street,
        city: user.city,
        houseNumber: user.houseNumber,
        phoneNumber: user.phoneNumber
      }
    });
    

  } catch (error) {
    console.error("Server error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
// get   /getUsers
module.exports.getUsers = async (req, res) => {
  try {
    const users = await User.find(); // נשלוף את כל המשתמשים
    res.status(200).json({ users });
  } catch (error) {
    res.status(500).json({ message: "Error retrieving users", error: error.message });
  }
};

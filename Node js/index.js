const express = require('express');
const mongoose = require('mongoose');
const app = express();
app.use(express.json());
const cors = require('cors');
app.use(cors());
bodyParser = require('body-parser');
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
const productRoutes = require('./Routes/productRoutes');
const categoryRoutes=require('./Routes/categoryRouter');
const userRoutes=require("./Routes/userRouter");
const orderRoutes = require("./Routes/orderRouter");
const productsToOrdersRoutes=require("./Routes/productsToOrdersRoutes");

mongoose.connect('mongodb://localhost:27017/Food');

app.use('/', productRoutes);
app.use('/',categoryRoutes);
app.use("/auth",userRoutes);
app.use("/api",orderRoutes);
app.use("/productsorders",productsToOrdersRoutes);

  
app.listen(3000, () => console.log('Server is running on port 3000'));


  


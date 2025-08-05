import { useState, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './Components/Home'
import Footer from './Components/Footer'
import Slider from 'react-slick';        // ייבוא הרכיב
import 'slick-carousel/slick/slick.css';      // עיצוב ברירת מחדל של הקרוסלה
import 'slick-carousel/slick/slick-theme.css'; // עיצוב נוסף לחצים ונקודות
import BranchesList from './Components/BranchesList'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CategoryPage from './Components/CategoryPage'
import ShowProdects from './Components/showProdects'
import Navbar from './Components/Navbar'
import ProductList from './Components/ProductList'
import Login from './Components/Login'
import Register from './Components/Register'
// import ShopCartList from './Store/ShopCartList'
import ShoopingCart from './Store/featuers/shoopingCart/shoopingCart'
import ProductDetail from './Components/ProductDetail'
import Payment from './Components/Payment'
import OrderComplete from './Components/OrderComplete'
import ProtectedRoute from './Components/ProtectedRoute'; // ייבוא הקומפוננטה החדשה
import EditProduct from './Components/EditProduct'
import Checkout from './Components/Checkout'

import AddProduct from './Components/AddProduct'
import UsersPage from './Components/UsersPage'
import OrdersPage from './Components/OrdersPage'
import OrderDetails from './Components/OrderDetails'
import MyOrders from './Components/MyOrders'
function App() {
  const [count, setCount] = useState(0);
  const cartIconRef = useRef(null); // ref עבור האייקון של העגלה

  return (
    <>

      <Router>
        <Routes>
          <Route path="/" element={<ProtectedRoute><><Navbar cartIconRef={cartIconRef} /><Home /></></ProtectedRoute>} />
          <Route path="/edit-product/:productId" element={<EditProduct />} />
          <Route path="/login" element={<Login />} />
          <Route path='/checkout' element={<Checkout></Checkout>}></Route>
          <Route path="/register" element={<Register />} />
          <Route path="/products" element={<ShowProdects />} />
          <Route path="/admin/orders" element={<OrdersPage />} />
          <Route path="/admin/users" element={<UsersPage />} />
          <Route path="/by-location" element={<CategoryPage></CategoryPage>} />
          <Route path='/cart' element={<ShoopingCart></ShoopingCart>}></Route>
          <Route path="/product/:id" element={<ProductDetail cartIconRef={cartIconRef} />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/order-complete" element={<OrderComplete />} />
          <Route path='/admin/add-product' element={<AddProduct></AddProduct>}></Route>
          <Route path="/my-orders" element={<MyOrders></MyOrders>} />
          <Route path="/orders/:orderCode" element={<OrderDetails />} />
        </Routes>
      </Router>

    </>
  )
}

export default App;

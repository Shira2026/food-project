import { configureStore } from "@reduxjs/toolkit";
import shoppingCartReducer from "../../Store/featuers/shoopingCart/shoopingCartSlice"; 
import userReducer from "../../Store/featuers/user/userSlice";
import productReducer from "../../Store/featuers/product/productSlice"
import orderReducer from "../../Store/featuers/order/orderSlice"
export const store = configureStore({
    reducer: {
        shoppingCart: shoppingCartReducer,
        user: userReducer,
        products:productReducer,
        order:orderReducer



        
    }
});

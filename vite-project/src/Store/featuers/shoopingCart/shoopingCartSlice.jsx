import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    arrProd: [
        // Example products:
        // { id: 1, name: "Croissant", price: 122, image_url: "images/French/croissant.webp", quantity: 1 },
        // { id: 2, name: "Macaron", price: 322, image_url: "images/French/macaron.jpg", quantity: 1 },
    ]
};

export const shoppingCartSlice = createSlice({
    name: "shoppingCart",
    initialState,
    reducers: {
        addProd: (state, action) => {
            const incoming = {
                ...action.payload,
                code: action.payload.code ?? Date.now(), // אם אין code – צור אחד
            };
        
            const existingIndex = state.arrProd.findIndex(item => item.code === incoming.code);
        
            if (existingIndex !== -1) {
                // המוצר כבר קיים – תעדכן כמות
                state.arrProd[existingIndex].quantity += 1;
            } else {
                // מוצר חדש – תוסיף אותו
                state.arrProd.push({
                    ...incoming,
                    quantity: 1
                });
            }
        },        
        
        deleteProd: (state, action) => {
            const codeToDelete = action.payload;
            state.arrProd = state.arrProd.filter(item => item.code !== codeToDelete);
        },
        
        
        
        updateQuantity: (state, action) => {
            const { code, quantity } = action.payload;
            const productIndex = state.arrProd.findIndex(item => item.code === code);
            
            if (productIndex !== -1) {
                const product = state.arrProd[productIndex];
                const newQuantity = product.quantity + quantity;
                
                // אפשר לבחור אם לא לאפשר פחות מ-1, או למחוק את המוצר
                if (newQuantity < 1) {
                    state.arrProd.splice(productIndex, 1); // מחיקה אם הכמות יורדת ל-0
                } else {
                    state.arrProd[productIndex].quantity = newQuantity;
                }
            }
        },
        
        selectProd: (state, action) => {
            const selected = state.arrProd.find(item => item.code === action.payload);
            console.log("Selected Product:", selected);
        },
        
        
        clearCart: (state) => {
            state.arrProd = []; // Clear all products from cart
        }
    }
});

export const { addProd, deleteProd, updateQuantity, selectProd, clearCart } = shoppingCartSlice.actions;
export default shoppingCartSlice.reducer;
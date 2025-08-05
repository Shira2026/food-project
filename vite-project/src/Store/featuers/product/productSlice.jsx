import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// ========== Async Thunks ==========

// קבלת כל המוצרים
export const fetchProducts = createAsyncThunk('products/fetchAll', async () => {
    const response = await axios.get('http://localhost:3000/getAllProducts');
    return response.data;
});

// הוספת מוצר
export const addProduct = createAsyncThunk('products/add', async (newProduct) => {
    const response = await axios.post('http://localhost:3000/addProduct', newProduct);
    return response.data;
});

// מחיקת מוצר
export const deleteProduct = createAsyncThunk('products/delete', async (productId) => {
    await axios.delete(`http://localhost:3000/deleteProduct/${productId}`);
    return productId;
});

// עריכת מוצר
export const updateProduct = createAsyncThunk('products/update', async (updatedProduct) => {
    const response = await axios.put(`http://localhost:3000/updateProduct/${updatedProduct._id}`, updatedProduct);
    return response.data;
});

// ========== Slice ==========
const productSlice = createSlice({
    name: 'products',
    initialState: {
        items: [],
        status: 'idle',
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            // Fetch
            .addCase(fetchProducts.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.items = action.payload;
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message;
            })
            // Add
            .addCase(addProduct.fulfilled, (state, action) => {
                state.items.push(action.payload);
            })
            // Delete
            .addCase(deleteProduct.fulfilled, (state, action) => {
                state.items = state.items.filter(p => p._id !== action.payload);
            })
            // Update
            .addCase(updateProduct.fulfilled, (state, action) => {
                const index = state.items.findIndex(p => p._id === action.payload._id);
                if (index !== -1) {
                    state.items[index] = action.payload;
                }
            });
    },
});

export default productSlice.reducer;

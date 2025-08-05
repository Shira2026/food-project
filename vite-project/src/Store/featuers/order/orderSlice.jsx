import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// שליחת הזמנה
export const submitOrder = createAsyncThunk(
  'order/submitOrder',
  async (orderData, thunkAPI) => {
    try {
      const response = await axios.post('http://localhost:3000/api/addOrder', orderData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      return response.data;
    } catch (error) {
      const message =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        'שגיאה כללית בשליחת ההזמנה';
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// שליפת ההזמנות של משתמש לפי מזהה
export const fetchUserOrders = createAsyncThunk(
  'order/fetchUserOrders',
  async (userCode, thunkAPI) => {
    try {
      const response = await axios.get(`http://localhost:3000/api/orders/byUser/${userCode}`);
      console.log(response.data);

      return {
        orders: response.data.items.orders,
        products: response.data.items.products
        
      };
    } catch (error) {
      const message =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        'שגיאה כללית בשליפת ההזמנות';
      return thunkAPI.rejectWithValue(message);
    }
  }
);

const initialState = {
  status: 'idle', // idle | loading | succeeded | failed
  error: null,
  orders: [],
  products: []
};

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    resetOrder: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitOrder.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(submitOrder.fulfilled, (state) => {
        state.status = 'succeeded';
      })
      .addCase(submitOrder.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'התרחשה שגיאה לא צפויה';
      })
      .addCase(fetchUserOrders.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchUserOrders.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.orders = action.payload.orders;
        state.products = action.payload.products;
      })
      .addCase(fetchUserOrders.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'התרחשה שגיאה בעת שליפת ההזמנות';
      });
  },
});

export const { resetOrder } = orderSlice.actions;
export default orderSlice.reducer;

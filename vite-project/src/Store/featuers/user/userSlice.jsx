import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentUser: null,
  isAdmin: false, // שדה נפרד אם נרצה גישה נוחה
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    login: (state, action) => {
      state.currentUser = action.payload;
      state.isAdmin = !!action.payload?.isAdmin;
      state.currentUser.userCode = action.payload._id || action.payload.userCode; // הוסף userCode
    },
    
    logout: (state) => {
      state.currentUser = null;
      state.isAdmin = false;
    },
  },
});

export const { login, logout } = userSlice.actions;
export default userSlice.reducer;

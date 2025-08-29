import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    customer: null,
  },
  reducers: {
    setCustomer: (state, action) => {
      state.customer = action.payload;
    },
  },
});

export const { setCustomer } = authSlice.actions;
export default authSlice.reducer;

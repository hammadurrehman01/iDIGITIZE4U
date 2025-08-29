import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  quotationIds: [],
};

const quotationSlice = createSlice({
  name: "quotation",
  initialState,
  reducers: {
    setQuotationIds: (state, action) => {
      state.quotationIds = [...state.quotationIds, action.payload];
    },
    removeQuotationId: (state, action) => {
      state.quotationIds = state.quotationIds.filter(
        (id) => id !== action.payload
      );
    },
  },
});

export const { setQuotationIds, removeQuotationId } = quotationSlice.actions;
export default quotationSlice.reducer;

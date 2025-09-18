import { createSlice } from "@reduxjs/toolkit";
import type { CustomerState } from "../types/store";

const initialState: CustomerState = {
  customer: [],
  payload: [], 
  codeId: "",
};

const customerSlice = createSlice({
  name: "customer",
  initialState,
  reducers: {
    setCustomer: (state, action) => {
      state.customer = action.payload;
    },
    setPost: (state, action) => {
      state.payload = action.payload;
    },
    setCodeId: (state, action) => {
      state.codeId = action.payload;
    },
  },
});

export const { setCustomer, setPost, setCodeId } = customerSlice.actions;
export default customerSlice.reducer;

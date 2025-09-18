import { createSlice } from "@reduxjs/toolkit";
import type { TransactionState } from "../types/store";

const initialState: TransactionState = {
  transaction: [],
  transactionItem: {},
  referencesId: "",
};

const transactionSlice = createSlice({
  name: "transaction",
  initialState,
  reducers: {
    setTransaction: (state, action) => {
      state.transaction = action.payload;
    },
    setTransactionItem: (state, action) => {
      state.referencesId = action.payload
      state.transactionItem = action.payload
    },
  },
});

export const { setTransaction, setTransactionItem } = transactionSlice.actions;
export default transactionSlice.reducer;

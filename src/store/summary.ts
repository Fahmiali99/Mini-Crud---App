import { createSlice } from "@reduxjs/toolkit";
import type { SummaryState } from "../types/store";

const initialState: SummaryState = {
    daily: [],
    monthly: [],
    yearly: [],
    topCustomer: [],
};

const summarySlice = createSlice({
    name: "customer",
    initialState,
    reducers: {
        setDaily: (state, action) => {
            state.daily = action.payload;
        },
        setMonthly: (state, action) => {
            state.monthly = action.payload;
        },
        setYearly: (state, action) => {
            state.yearly = action.payload;
        },
        setTopCustomer: (state, action) => {
            state.topCustomer = action.payload;
        },
    },
});

export const { setDaily, setMonthly, setYearly, setTopCustomer } = summarySlice.actions;
export default summarySlice.reducer;

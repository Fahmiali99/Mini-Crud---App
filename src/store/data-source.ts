import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  provinces: [],
  citys: [],
};

const dataSourceSlice = createSlice({
  name: "datasource",
  initialState,
  reducers: {
    setProvinces: (state, action) => {
      state.provinces = action.payload;
    },
    setCitys: (state, action) => {
      state.citys = action.payload;
    },
  },
});

export const { setProvinces, setCitys } = dataSourceSlice.actions;
export default dataSourceSlice.reducer;
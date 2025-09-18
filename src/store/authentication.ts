import { createSlice } from "@reduxjs/toolkit";
import type { AuthState } from "../types/store";

const initialState: AuthState = {
  token: localStorage.getItem("user-token") || "",
  user: null,
  forgot: {}
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setToken: (state, action) => {
      state.token = action.payload;
      localStorage.setItem("user-token", action.payload);
      localStorage.setItem("user-token-time", Date.now().toString());
    },
    setUser: (state, action) => {
      state.user = action.payload;
    },
    setForgot: (state, action) => {
      state.forgot = action.payload;
    },
    setLogout: (state) => {
      state.token = "";
      state.user = null;
      localStorage.removeItem("user-token");
      localStorage.removeItem("user-token-time");
    },
  },
});

export const { setToken, setUser, setLogout, setForgot } = authSlice.actions;
export default authSlice.reducer;

import { createSlice } from "@reduxjs/toolkit";

const authenticateSlice = createSlice({
  name: "authenticate",
  initialState: { isAuthenticate: false },
  reducers: {
    login: (state) => {
      state.isAuthenticate = true;
    },
    logout: (state) => {
      state.isAuthenticate = false;
    },
  },
});

export const authenticateActions = authenticateSlice.actions;

export default authenticateSlice;

import { configureStore } from "@reduxjs/toolkit";
import counterSlice from "./counterSlice";
import authenticateSlice from "./authenticateSlice";

const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
    authenticate: authenticateSlice.reducer,
  },
});

export default store;

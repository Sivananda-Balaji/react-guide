import { createSlice } from "@reduxjs/toolkit";

const initialCartState = {
  cartItems: [],
  changed: false,
  showCart: false,
  notification: null,
};

const cartSlice = createSlice({
  name: "cart",
  initialState: initialCartState,
  reducers: {
    toggle: (state) => {
      state.showCart = !state.showCart;
    },
    addCart: (state, action) => {
      state.changed = true;
      const newItem = action.payload;
      const existingItem = state.cartItems.find(
        (item) => item.id === newItem.id,
      );
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.cartItems.push({
          ...newItem,
          quantity: 1,
        });
      }
    },
    removeItem: (state, action) => {
      const existingItem = state.cartItems.find(
        (item) => item.id === action.payload,
      );
      if (!existingItem) {
        return;
      }
      state.changed = true;
      if (existingItem.quantity === 1) {
        state.cartItems = state.cartItems.filter(
          (item) => item.id !== action.payload,
        );
      } else {
        existingItem.quantity -= 1;
      }
    },
    showNotification: (state, action) => {
      state.notification = {
        status: action.payload.status,
        title: action.payload.title,
        message: action.payload.message,
      };
    },
    setCartItems: (state, action) => {
      state.cartItems = action.payload;
      state.changed = false;
    },
  },
});

export const cartActions = cartSlice.actions;

export const sendCartItems = (cartItems) => {
  return async (dispatch) => {
    try {
      dispatch(
        cartActions.showNotification({
          status: "Pending",
          title: "Sending...",
          message: "Sending cart data.",
        }),
      );
      const response = await fetch(
        "https://react-redux-cart-30739-default-rtdb.asia-southeast1.firebasedatabase.app/cart.json",
        { method: "PUT", body: JSON.stringify({ cartItems }) },
      );
      if (!response.ok) {
        throw new Error("Sending cart data failed.");
      }
      dispatch(
        cartActions.showNotification({
          status: "success",
          title: "Success",
          message: "Sent cart data successfully!",
        }),
      );
    } catch (err) {
      console.log(err);
      dispatch(
        cartActions.showNotification({
          status: "error",
          title: "Error",
          message: "Failed to send cart data.",
        }),
      );
    }
  };
};

export const fetchCartItems = () => {
  return async (dispatch) => {
    try {
      const response = await fetch(
        "https://react-redux-cart-30739-default-rtdb.asia-southeast1.firebasedatabase.app/cart.json",
      );
      if (!response.ok) {
        throw new Error("Fetching cart data failed.");
      }
      const data = await response.json();
      dispatch(cartActions.setCartItems(data?.cartItems ?? []));
    } catch (err) {
      console.log(err);
      dispatch(
        cartActions.showNotification({
          status: "error",
          title: "Error",
          message: "Failed to fetch cart items!",
        }),
      );
    }
  };
};

export default cartSlice;

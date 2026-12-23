import { createContext, useReducer } from "react";

export const CartContext = createContext({
  items: [],
  addItem: (item) => {},
  removeItem: (id) => {},
  clearCart: () => {},
});

const cartReducer = (state, action) => {
  if (action.type === "ADD_ITEM") {
    let updatedItems = [...state.items];
    const itemIndex = updatedItems.findIndex(
      (item) => item.id === action.item.id,
    );
    if (itemIndex === -1) {
      updatedItems.push({ ...action.item, quantity: 1 });
    } else {
      const existingItem = updatedItems[itemIndex];
      updatedItems[itemIndex] = {
        ...existingItem,
        quantity: existingItem.quantity + 1,
      };
    }
    return { ...state, items: updatedItems };
  }
  if (action.type === "REMOVE_ITEM") {
    const updatedItems = [...state.items];
    const itemIndex = updatedItems.findIndex((item) => item.id === action.id);
    const existingItem = updatedItems[itemIndex];
    if (existingItem.quantity === 1) {
      updatedItems.splice(itemIndex, 1);
    } else {
      updatedItems[itemIndex] = {
        ...existingItem,
        quantity: existingItem.quantity - 1,
      };
    }
    return { ...state, items: updatedItems };
  }
  if (action.type === "CLEAR_CART") {
    return { ...state, items: [] };
  }
  return state;
};

const CartContextProvider = ({ children }) => {
  const [cart, dispatchCartAction] = useReducer(cartReducer, { items: [] });
  const addItem = (item) => {
    dispatchCartAction({ type: "ADD_ITEM", item });
  };
  const removeItem = (id) => {
    dispatchCartAction({ type: "REMOVE_ITEM", id });
  };
  const clearCart = () => {
    dispatchCartAction({ type: "CLEAR_CART" });
  };
  const cartContext = {
    items: cart.items,
    addItem,
    removeItem,
    clearCart,
  };
  console.log(cart);
  return <CartContext value={cartContext}>{children}</CartContext>;
};

export default CartContextProvider;

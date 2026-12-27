import { createStore } from "redux";

const initialState = {
  count: 0,
  showCounter: true,
};

const countReducer = (state = initialState, action) => {
  if (action.type === "increment") {
    return { ...state, count: state.count + 1 };
  }
  if (action.type === "decrement") {
    return { ...state, count: state.count - 1 };
  }
  if (action.type === "increase") {
    return { ...state, count: state.count + action.payload };
  }
  if (action.type === "toggle") {
    return {
      ...state,
      showCounter: !state.showCounter,
    };
  }
  return state;
};

const store = createStore(countReducer);

export default store;

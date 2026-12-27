import { useDispatch, useSelector } from "react-redux";
import Cart from "./components/Cart/Cart";
import Layout from "./components/Layout/Layout";
import Products from "./components/Shop/Products";
import { useEffect } from "react";
import { cartActions } from "./store/cartSlice";
import Notification from "./components/UI/Notification";

let initialLoad = true;

function App() {
  const showCart = useSelector((state) => state.cart.showCart);
  const cartItems = useSelector((state) => state.cart.cartItems);
  const notification = useSelector((state) => state.cart.notification);
  const dispatch = useDispatch();
  useEffect(() => {
    const sendCartData = async () => {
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
    if (initialLoad) {
      initialLoad = false;
      return;
    }
    sendCartData();
  }, [cartItems, dispatch]);
  return (
    <>
      {notification && <Notification {...notification} />}
      <Layout>
        {showCart && <Cart />}
        <Products />
      </Layout>
    </>
  );
}

export default App;

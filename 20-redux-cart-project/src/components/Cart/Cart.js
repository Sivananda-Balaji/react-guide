import { useSelector } from "react-redux";
import Card from "../UI/Card";
import classes from "./Cart.module.css";
import CartItem from "./CartItem";

const Cart = (props) => {
  const cartItems = useSelector((state) => state.cart.cartItems);

  return (
    <Card className={classes.cart}>
      <h2>Your Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <p>Cart is Empty. kindly add from the below products.</p>
      ) : (
        <ul>
          {cartItems.map((item) => (
            <CartItem item={item} key={item.id} />
          ))}
        </ul>
      )}
    </Card>
  );
};

export default Cart;

import { useContext } from "react";
import Modal from "../UI/Modal";
import { CartContext } from "../store/CartContext";
import Button from "../UI/Button";
import { currencyFormatter } from "../utils/formatting";
import { UserProgressContext } from "../store/UserProgressContext";
import CartItem from "./CartItem";

const Cart = () => {
  const { items, addItem, removeItem } = useContext(CartContext);
  const { progress, hideCart, showCheckout } = useContext(UserProgressContext);
  const totalPrice = items.reduce(
    (acc, item) => acc + item.quantity * item.price,
    0,
  );
  const handleHideCart = () => {
    hideCart();
  };
  const handleShowCheckout = () => {
    showCheckout();
  };
  return (
    <Modal
      className="cart"
      open={progress === "cart"}
      onModalClose={progress === "cart" ? () => handleHideCart() : null}
    >
      <h2> Your Cart</h2>
      <ul>
        {items.map((item) => (
          <CartItem
            key={item.id}
            name={item.name}
            price={item.price}
            quantity={item.quantity}
            onIncrease={() => addItem(item)}
            onDecrease={() => removeItem(item.id)}
          />
        ))}
      </ul>
      <p className="cart-total">{currencyFormatter.format(totalPrice)}</p>
      <p className="modal-actions">
        <Button textOnly={true} onClick={handleHideCart}>
          Close
        </Button>
        {items.length > 0 ? (
          <Button onClick={handleShowCheckout}>Checkout</Button>
        ) : null}
      </p>
    </Modal>
  );
};
export default Cart;

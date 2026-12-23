import { useContext, useMemo } from "react";
import Modal from "../UI/Modal";
import { CartContext } from "../store/CartContext";
import { UserProgressContext } from "../store/UserProgressContext";
import Input from "../UI/Input";
import Button from "../UI/Button";
import { placeOrder } from "../api/api";
import useHttp from "../hooks/useHttp";
import Error from "./Error";

const Checkout = () => {
  const { data, isLoading, error, sendRequest, clearData } = useHttp(
    "/api/orders/",
    useMemo(
      () => ({
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      }),
      [],
    ),
    "",
  );
  const { items, clearCart } = useContext(CartContext);
  const { progress, hideCheckout } = useContext(UserProgressContext);
  const totalAmount = items.reduce(
    (acc, item) => acc + item.quantity * item.price,
    0,
  );
  const handleSubmit = async (event) => {
    event.preventDefault();
    const fd = new FormData(event.target);
    const userData = Object.fromEntries(fd.entries());
    console.log(userData);
    const order = {
      items,
      customer: userData,
    };

    sendRequest(JSON.stringify({ order }));
  };

  const handleFinish = () => {
    clearCart();
    hideCheckout();
    clearData();
  };
  if (data && !error) {
    return (
      <Modal open={progress === "checkout"} onModalClose={handleFinish}>
        <h2>Success!</h2>
        <p>Your order was submitted successfully.</p>
        <p> we will get back to you for more details via email.</p>
        <p className="modal-actions">
          <Button onClick={handleFinish}>Okay</Button>
        </p>
      </Modal>
    );
  }
  return (
    <Modal open={progress === "checkout"} onModalClose={() => hideCheckout()}>
      <form onSubmit={handleSubmit}>
        <h2>Checkout</h2>
        {error && <Error title="Failed to Submit Order" description={error} />}
        <p>Total Amount: {totalAmount}</p>

        <Input label="Full Name" type="text" id="name" />
        <Input label="Email Address" type="email" id="email" />
        <Input label="Street" type="text" id="street" />
        <div className="control-row">
          <Input label="Postal Code" type="text" id="postal-code" />
          <Input label="City" type="text" id="city" />
        </div>
        <p className="modal-actions">
          {isLoading ? (
            <span>Submitting Order...</span>
          ) : (
            <>
              <Button
                type="button"
                textOnly={true}
                onClick={() => hideCheckout()}
              >
                Close
              </Button>
              <Button>Submit Order</Button>
            </>
          )}
        </p>
      </form>
    </Modal>
  );
};

export default Checkout;

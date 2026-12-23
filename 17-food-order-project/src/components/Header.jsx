import { useContext } from "react";
import foodHeaderLogo from "../assets/logo.jpg";
import Button from "../UI/Button";
import { CartContext } from "../store/CartContext";
import { UserProgressContext } from "../store/UserProgressContext";

const Header = () => {
  const { items } = useContext(CartContext);
  const { showCart } = useContext(UserProgressContext);
  const totalItemQuantity = items.reduce((acc, item) => acc + item.quantity, 0);
  const handleShowCart = () => {
    showCart();
  };
  return (
    <header id="main-header">
      <div id="title">
        <img src={foodHeaderLogo} alt="food order header logo" />
        <h1>React Food</h1>
      </div>
      <nav>
        <Button textOnly={true} onClick={handleShowCart}>
          Cart ({totalItemQuantity})
        </Button>
      </nav>
    </header>
  );
};

export default Header;

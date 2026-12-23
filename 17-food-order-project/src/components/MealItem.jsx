import { useContext } from "react";
import Button from "../UI/Button";
import { currencyFormatter } from "../utils/formatting";
import { CartContext } from "../store/CartContext";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const MealItem = ({ meal }) => {
  const { name, price, description, image } = meal;
  const fullImageUrl = `${BASE_URL}/${image}`;
  const { addItem } = useContext(CartContext);
  const handleAddToCart = () => {
    addItem(meal);
  };
  return (
    <li className="meal-item">
      <article>
        <img src={fullImageUrl} alt={name} />
        <div>
          <h3>{name}</h3>
          <p className="meal-item-price">{currencyFormatter.format(price)}</p>
          <p className="meal-item-description">{description}</p>
        </div>
        <p className="meal-item-actions">
          <Button onClick={handleAddToCart}>Add to Cart</Button>
        </p>
      </article>
    </li>
  );
};

export default MealItem;

import { Link } from "react-router-dom";

const PRODUCTS = [
  { id: "p-1", title: "Watches" },
  { id: "p-2", title: "Laptops" },
  { id: "p-3", title: "Tablets" },
];

const Products = () => {
  return (
    <div>
      <h2>My Products</h2>
      <ul>
        {PRODUCTS.map((product) => (
          <li key={product.id}>
            <Link to={`/products/${product.title}`}>{product.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Products;

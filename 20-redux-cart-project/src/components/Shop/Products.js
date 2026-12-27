import productList from "../../data/productData";
import ProductItem from "./ProductItem";
import classes from "./Products.module.css";

const Products = (props) => {
  return (
    <section className={classes.products}>
      <h2>Buy your favorite products</h2>
      <ul>
        {productList.map((item) => (
          <ProductItem item={item} key={item.id} />
        ))}
      </ul>
    </section>
  );
};

export default Products;

import { useParams } from "react-router-dom";

const ProductDetails = () => {
  const param = useParams();
  return (
    <div>
      <h2>Product Details</h2>
      <p>Information about the {param.productName}</p>
    </div>
  );
};

export default ProductDetails;

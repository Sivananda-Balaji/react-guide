import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate("/products");
  };
  return (
    <div>
      <h1>My Homepage</h1>
      <p>Welcome to the Homepage</p>
      <div>
        <button onClick={handleNavigate}>Navigate</button>
      </div>
    </div>
  );
};

export default Home;

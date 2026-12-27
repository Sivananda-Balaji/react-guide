import { useDispatch, useSelector } from "react-redux";
import classes from "./Header.module.css";
import { authenticateActions } from "../store/authenticateSlice";

const Header = () => {
  const isAuthenticated = useSelector(
    (state) => state.authenticate.isAuthenticate,
  );
  const dispatch = useDispatch();
  const handleLogout = () => {
    dispatch(authenticateActions.logout());
  };
  return (
    <header className={classes.header}>
      <h1>Redux Auth</h1>
      {isAuthenticated && (
        <nav>
          <ul>
            <li>
              <a href="/">My Products</a>
            </li>
            <li>
              <a href="/">My Sales</a>
            </li>
            <li>
              <button onClick={handleLogout}>Logout</button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;

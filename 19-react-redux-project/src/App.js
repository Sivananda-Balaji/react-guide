import { useSelector } from "react-redux";
import Auth from "./components/Auth";
import Counter from "./components/Counter";
import CounterClass from "./components/CounterClass";
import CounterTwo from "./components/CounterTwo";
import Header from "./components/Header";
import UserProfile from "./components/UserProfile";

function App() {
  const isAuthenticated = useSelector(
    (state) => state.authenticate.isAuthenticate,
  );
  return (
    <>
      {/* <Counter /> */}
      {/* <CounterClass /> */}
      <Header />
      {!isAuthenticated && <Auth />}
      {isAuthenticated && <UserProfile />}
      {isAuthenticated && <CounterTwo />}
    </>
  );
}

export default App;

import gameLogo from "/game-logo.png";

const Header = () => {
  return (
    <header>
      <img src={gameLogo} alt="game-logo" />
      <h1>Tic Tac Toe</h1>
    </header>
  );
};

export default Header;

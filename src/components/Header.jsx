import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <h1>🎥 Moviee</h1>
      <Link to="/">Home</Link>
    </header>
  );
}

export default Header;

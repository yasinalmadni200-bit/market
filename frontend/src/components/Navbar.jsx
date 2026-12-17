
import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        MarketLane
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/orders">Orders</Link>
        <Link to="/cart">Cart ({cartCount})</Link>
        <Link to="/login">Login</Link>
        <Link to="/register" className="register-link">
          Register
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;

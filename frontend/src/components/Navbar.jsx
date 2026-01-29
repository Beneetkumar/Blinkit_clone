import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "../styles/main.css";

const Navbar = () => {
  const { cartCount } = useContext(CartContext);

  return (
    <nav className="navbar">
      <h2>Blinkit</h2>

      <div>
        <Link to="/">Home</Link>

        <Link to="/cart" className="cart-link">
          Cart ({cartCount})
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;

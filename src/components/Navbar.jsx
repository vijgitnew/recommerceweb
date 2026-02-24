import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { cartItems } = useContext(CartContext);

  return (
    <nav style={styles.nav}>
      
      {/* Logo / Home */}
      <Link to="/" style={styles.logo}>
        React Store
      </Link>

      {/* Cart Section */}
      <Link to="/cart" style={styles.cart}>
        🛒 Cart ({cartItems.length})
      </Link>

    </nav>
  );
}

const styles = {
  nav: {
    padding: "15px 30px",
    background: "#111",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    position: "sticky",
    top: 0,
    zIndex: 1000
  },
  logo: {
    color: "white",
    textDecoration: "none",
    fontSize: "20px",
    fontWeight: "bold"
  },
  cart: {
    color: "white",
    textDecoration: "none",
    fontSize: "16px",
    background: "#ff6b6b",
    padding: "6px 12px",
    borderRadius: "20px"
  }
};

export default Navbar;
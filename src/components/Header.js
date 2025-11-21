import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Header() {
  const total = useSelector((state) => state.cart.totalQuantity);

  return (
    <header className="header">
      <Link to="/">Home</Link>
      <Link to="/products">Products</Link>

      <Link to="/cart" className="cart-icon">
        🛒 {total}
      </Link>
    </header>
  );
}
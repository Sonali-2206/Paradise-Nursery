import { useDispatch, useSelector } from "react-redux";
import { increaseQty, decreaseQty, deleteItem } from "../store/cartSlice";
import { Link } from "react-router-dom";

export default function CartPage() {
  const { items, totalPrice, totalQuantity } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Shopping Cart</h2>

      <p>Total Items: {totalQuantity}</p>
      <p>Total Price: ₹{totalPrice}</p>

      {items.map((i) => (
        <div className="cart-item" key={i.id}>
          <img src={i.img} alt={i.name} />
          <h3>{i.name}</h3>
          <p>₹{i.price}</p>

          <div>
            <button onClick={() => dispatch(increaseQty(i.id))}>+</button>
            <span>{i.quantity}</span>
            <button onClick={() => dispatch(decreaseQty(i.id))}>-</button>
          </div>

          <button onClick={() => dispatch(deleteItem(i.id))}>Delete</button>
        </div>
      ))}

      <button onClick={() => alert("Coming Soon!")}>Checkout</button>

      <Link to="/products">
        <button>Continue Shopping</button>
      </Link>
    </div>
  );
}
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../store/cartSlice";

export default function PlantCard({ plant }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const alreadyAdded = cartItems.some((i) => i.id === plant.id);

  return (
    <div className="plant-card">
      <img src={plant.img} alt={plant.name} />
      <h3>{plant.name}</h3>
      <p>₹{plant.price}</p>

      <button disabled={alreadyAdded} onClick={() => dispatch(addToCart(plant))}>
        {alreadyAdded ? "Added" : "Add to Cart"}
      </button>
    </div>
  );
}
import { Link } from "react-router-dom";
import "./Landing.css";

export default function LandingPage() {
  return (
    <div className="landing-container">
      <h1>GreenLeaf Nursery</h1>

      <p>
        We bring nature to your home with fresh, healthy, beautiful houseplants.
        Explore a wide range of indoor, flowering, and medicinal plants!
      </p>

      <Link to="/products">
        <button className="start-btn">Get Started</button>
      </Link>
    </div>
  );
}
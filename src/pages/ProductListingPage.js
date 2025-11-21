import { plants } from "../data";
import PlantCard from "../components/PlantCard";

export default function ProductListingPage() {
  const categories = [...new Set(plants.map((p) => p.category))];

  return (
    <div>
      <h2>Our Plants</h2>

      {categories.map((cat) => (
        <div key={cat}>
          <h3>{cat}</h3>
          <div className="grid">
            {plants
              .filter((p) => p.category === cat)
              .map((plant) => (
                <PlantCard plant={plant} key={plant.id} />
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
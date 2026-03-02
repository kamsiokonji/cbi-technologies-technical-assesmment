import data from "../data/data.json";
import ProductCard from "./product-card";

export default function ProductsList() {
  return (
    <div className="grid md:grid-cols-3 grid-cols-1 gap-8">
      {data &&
        data.length > 0 &&
        data.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
    </div>
  );
}

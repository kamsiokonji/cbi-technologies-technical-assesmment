import Cart from "./components/cart";
import Header from "./components/header";
import ProductsList from "./components/products-list";

function App() {
  return (
    <div>
      <Header />
      <div className="flex flex-col lg:flex-row gap-6 lg:items-start p-6">
        <div className="lg:w-2/3">
          <ProductsList />
        </div>
        <div className="lg:w-1/3">
          <Cart />
        </div>
      </div>
    </div>
  );
}

export default App;
